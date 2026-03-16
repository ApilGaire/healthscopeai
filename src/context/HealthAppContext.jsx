import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import { useLocalStorageState } from '../hooks/useLocalStorageState';
import { initialAppState } from '../data/mockData';
import { loadStoredState, persistState } from '../services/healthStorage';
import { analyzeUserHealthData, generateHealthReport, summarizeSymptoms } from '../services/openai';
import {
  calculateHealthScore,
  calculateWeeklyProgress,
  getActiveSymptoms,
  getLatestLog,
  getSymptomBreakdown,
  getTimelineItems,
  getTrendData,
} from '../utils/healthMetrics';

const HealthAppContext = createContext(null);

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function sortByDateDescending(items, key) {
  return [...items].sort((a, b) => new Date(b[key]) - new Date(a[key]));
}

function normalizeChatList(chats) {
  return [...chats].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
}

function toNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function HealthAppProvider({ children }) {
  const [state, setState] = useLocalStorageState(initialAppState, loadStoredState, persistState);
  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const updateState = useCallback(
    (updater) => {
      setState((previous) => (typeof updater === 'function' ? updater(previous) : updater));
    },
    [setState],
  );

  const login = useCallback(
    ({ email }) => {
      updateState((previous) => ({
        ...previous,
        isAuthenticated: true,
        user: {
          ...previous.user,
          email: email || previous.user.email,
        },
      }));
    },
    [updateState],
  );

  const logout = useCallback(() => {
    updateState((previous) => ({
      ...previous,
      isAuthenticated: false,
    }));
  }, [updateState]);

  const updateUserProfile = useCallback(
    (updates) => {
      updateState((previous) => ({
        ...previous,
        user: {
          ...previous.user,
          ...updates,
          baselineVitals: {
            ...previous.user.baselineVitals,
            ...(updates.baselineVitals ?? {}),
          },
        },
      }));
    },
    [updateState],
  );

  const upsertDailyLog = useCallback(
    (logPayload) => {
      const normalizedLog = {
        id: logPayload.id ?? `log-${logPayload.date}`,
        date: logPayload.date,
        symptoms: logPayload.symptoms ?? [],
        sleepHours: toNumber(logPayload.sleepHours),
        waterIntakeL: toNumber(logPayload.waterIntakeL),
        mood: toNumber(logPayload.mood, 3),
        activityMinutes: toNumber(logPayload.activityMinutes),
        bloodPressure: logPayload.bloodPressure,
        sugarLevel: toNumber(logPayload.sugarLevel),
        restingHeartRate: toNumber(logPayload.restingHeartRate),
        notes: logPayload.notes ?? '',
      };

      updateState((previous) => {
        const remainingLogs = previous.dailyLogs.filter(
          (log) => log.id !== normalizedLog.id && log.date !== normalizedLog.date,
        );

        return {
          ...previous,
          dailyLogs: sortByDateDescending([normalizedLog, ...remainingLogs], 'date'),
        };
      });
    },
    [updateState],
  );

  const setActiveChatId = useCallback(
    (chatId) => {
      updateState((previous) => ({
        ...previous,
        activeChatId: chatId,
      }));
    },
    [updateState],
  );

  const createNewChat = useCallback(
    (title = 'New health conversation') => {
      const timestamp = new Date().toISOString();
      const newChat = {
        id: createId('chat'),
        title,
        updatedAt: timestamp,
        messages: [
          {
            id: createId('msg'),
            role: 'assistant',
            timestamp,
            content:
              'I’m ready to help review symptoms, summarize trends, or draft a detailed health report. Tell me what you want to explore.',
          },
        ],
      };

      updateState((previous) => ({
        ...previous,
        activeChatId: newChat.id,
        chats: normalizeChatList([newChat, ...previous.chats]),
      }));

      return newChat.id;
    },
    [updateState],
  );

  const generateNewReport = useCallback(async () => {
    const snapshot = stateRef.current;
    const newReport = await generateHealthReport({
      profile: snapshot.user,
      logs: snapshot.dailyLogs,
    });

    updateState((previous) => ({
      ...previous,
      reports: sortByDateDescending([newReport, ...previous.reports], 'date'),
    }));

    return newReport;
  }, [updateState]);

  const sendChatMessage = useCallback(
    async ({ content, chatId }) => {
      const trimmed = content.trim();
      if (!trimmed) {
        return null;
      }

      const snapshot = stateRef.current;
      let targetChatId = chatId || snapshot.activeChatId;

      if (!targetChatId) {
        targetChatId = createNewChat();
      }

      const userMessage = {
        id: createId('msg'),
        role: 'user',
        timestamp: new Date().toISOString(),
        content: trimmed,
      };

      updateState((previous) => ({
        ...previous,
        activeChatId: targetChatId,
        chats: normalizeChatList(
          previous.chats.map((chat) =>
            chat.id === targetChatId
              ? {
                  ...chat,
                  title:
                    chat.title === 'New health conversation' || chat.messages.length <= 1
                      ? trimmed.slice(0, 32)
                      : chat.title,
                  updatedAt: userMessage.timestamp,
                  messages: [...chat.messages, userMessage],
                }
              : chat,
          ),
        ),
      }));

      let replyText = '';

      if (/report|generate|create my health report/i.test(trimmed)) {
        const reportPreview = await generateHealthReport({
          profile: snapshot.user,
          logs: snapshot.dailyLogs,
        });

        replyText = `${reportPreview.summary}

Key recommendations:
• ${reportPreview.sections.recommendations.join('\n• ')}

Open the Reports page to save a polished version for your demo.`;
      } else if (/trend|weekly|sleep|water|activity|analytics/i.test(trimmed)) {
        const analysis = await analyzeUserHealthData({
          profile: snapshot.user,
          logs: snapshot.dailyLogs,
        });

        replyText = `${analysis.overview}

Highlights:
• ${analysis.highlights.join('\n• ')}

Next steps:
• ${analysis.nextSteps.join('\n• ')}`;
      } else {
        replyText = await summarizeSymptoms({
          symptoms: getActiveSymptoms(snapshot.dailyLogs),
          recentLogs: snapshot.dailyLogs,
        });
      }

      const assistantMessage = {
        id: createId('msg'),
        role: 'assistant',
        timestamp: new Date().toISOString(),
        content: replyText,
      };

      updateState((previous) => ({
        ...previous,
        activeChatId: targetChatId,
        chats: normalizeChatList(
          previous.chats.map((chat) =>
            chat.id === targetChatId
              ? {
                  ...chat,
                  updatedAt: assistantMessage.timestamp,
                  messages: [...chat.messages, assistantMessage],
                }
              : chat,
          ),
        ),
      }));

      return assistantMessage;
    },
    [createNewChat, updateState],
  );

  const reports = useMemo(() => sortByDateDescending(state.reports, 'date'), [state.reports]);
  const latestLog = useMemo(() => getLatestLog(state.dailyLogs), [state.dailyLogs]);
  const activeSymptoms = useMemo(() => getActiveSymptoms(state.dailyLogs), [state.dailyLogs]);
  const healthScore = useMemo(() => calculateHealthScore(state.dailyLogs), [state.dailyLogs]);
  const weeklyProgress = useMemo(() => calculateWeeklyProgress(state.dailyLogs), [state.dailyLogs]);
  const trendData = useMemo(() => getTrendData(state.dailyLogs), [state.dailyLogs]);
  const symptomBreakdown = useMemo(() => getSymptomBreakdown(state.dailyLogs), [state.dailyLogs]);
  const timelineItems = useMemo(() => getTimelineItems(state.dailyLogs, reports), [state.dailyLogs, reports]);

  const latestReport = reports[0] ?? null;
  const activeChat = state.chats.find((chat) => chat.id === state.activeChatId) ?? state.chats[0] ?? null;
  const bmi = useMemo(() => {
    const heightM = state.user.heightCm / 100;
    return heightM ? (state.user.weightKg / (heightM * heightM)).toFixed(1) : '0.0';
  }, [state.user.heightCm, state.user.weightKg]);

  const value = useMemo(
    () => ({
      ...state,
      reports,
      activeChat,
      latestLog,
      latestReport,
      activeSymptoms,
      healthScore,
      weeklyProgress,
      trendData,
      symptomBreakdown,
      timelineItems,
      bmi,
      login,
      logout,
      updateUserProfile,
      upsertDailyLog,
      createNewChat,
      setActiveChatId,
      sendChatMessage,
      generateNewReport,
    }),
    [
      state,
      reports,
      activeChat,
      latestLog,
      latestReport,
      activeSymptoms,
      healthScore,
      weeklyProgress,
      trendData,
      symptomBreakdown,
      timelineItems,
      bmi,
      login,
      logout,
      updateUserProfile,
      upsertDailyLog,
      createNewChat,
      setActiveChatId,
      sendChatMessage,
      generateNewReport,
    ],
  );

  return <HealthAppContext.Provider value={value}>{children}</HealthAppContext.Provider>;
}

export function useHealthApp() {
  const context = useContext(HealthAppContext);

  if (!context) {
    throw new Error('useHealthApp must be used within a HealthAppProvider');
  }

  return context;
}
