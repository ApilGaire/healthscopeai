import { FileText, Loader2, Plus, Send, Sparkles, TrendingUp } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ChatMessageBubble from '../components/chat/ChatMessageBubble';
import PageHeader from '../components/common/PageHeader';
import { buttonClasses } from '../components/ui/Button';
import Card from '../components/ui/Card';
import { useHealthApp } from '../context/HealthAppContext';
import { formatLongDate } from '../utils/healthMetrics';

const suggestedPrompts = [
  'Analyze my symptoms',
  'Create my health report',
  'Show my weekly trend',
  'Suggest improvements',
];

export default function ChatPage() {
  const {
    user,
    chats,
    reports,
    activeChat,
    activeChatId,
    setActiveChatId,
    createNewChat,
    sendChatMessage,
    healthScore,
    activeSymptoms,
    latestLog,
    latestReport,
  } = useHealthApp();

  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const endRef = useRef(null);

  const messages = activeChat?.messages ?? [];

  useEffect(() => {
    if (!activeChatId && chats.length) {
      setActiveChatId(chats[0].id);
    }
  }, [activeChatId, chats, setActiveChatId]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, isSending]);

  const latestVitals = useMemo(
    () => ({
      bloodPressure: latestLog?.bloodPressure ?? user.baselineVitals.bloodPressure,
      sugarLevel: latestLog?.sugarLevel ?? user.baselineVitals.sugarLevel,
      restingHeartRate: latestLog?.restingHeartRate ?? user.baselineVitals.restingHeartRate,
    }),
    [latestLog, user.baselineVitals],
  );

  const handleSend = async (customPrompt) => {
    const value = (customPrompt ?? input).trim();

    if (!value) {
      return;
    }

    setIsSending(true);
    setInput('');

    try {
      await sendChatMessage({ content: value, chatId: activeChat?.id });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="AI assistant"
        title="Health AI chat workspace"
        description="Review symptoms, summarize trends, and draft reports through a conversation-first workflow."
        action={
          <button type="button" className={buttonClasses({ variant: 'secondary', size: 'md' })} onClick={() => createNewChat()}>
            <Plus className="h-4 w-4" />
            New chat
          </button>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[280px_minmax(0,1fr)_300px]">
        <Card className="flex h-fit flex-col">
          <button
            type="button"
            className={buttonClasses({ variant: 'primary', size: 'md', className: 'w-full' })}
            onClick={() => createNewChat()}
          >
            <Plus className="h-4 w-4" />
            Start fresh conversation
          </button>

          <div className="mt-6">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Previous chats</p>
            <div className="mt-3 space-y-2">
              {chats.map((chat) => {
                const active = chat.id === activeChat?.id;

                return (
                  <button
                    key={chat.id}
                    type="button"
                    onClick={() => setActiveChatId(chat.id)}
                    className={`w-full rounded-[24px] border px-4 py-3 text-left transition ${
                      active
                        ? 'border-brand-200 bg-brand-50 text-brand-800'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:bg-brand-50/60'
                    }`}
                  >
                    <p className="truncate text-sm font-semibold">{chat.title}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      {new Date(chat.updatedAt).toLocaleDateString()} • {chat.messages.length} messages
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Reports</p>
            <div className="mt-3 space-y-2">
              {reports.slice(0, 3).map((report) => (
                <Link
                  key={report.id}
                  to="/reports"
                  className="block rounded-[24px] border border-slate-200 bg-white px-4 py-3 transition hover:border-brand-200 hover:bg-brand-50/50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">{report.title}</p>
                      <p className="mt-1 text-xs text-slate-400">{formatLongDate(report.date)}</p>
                    </div>
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Card>

        <Card className="flex min-h-[740px] flex-col p-0">
          <div className="border-b border-slate-200 px-6 py-5">
            <p className="text-sm font-medium text-brand-700">Conversation</p>
            <h3 className="mt-1 text-xl font-semibold text-slate-900">{activeChat?.title ?? 'New health conversation'}</h3>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
            {messages.map((message) => (
              <ChatMessageBubble key={message.id} message={message} />
            ))}

            {isSending ? (
              <div className="flex items-center gap-3 rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-500">
                <Loader2 className="h-4 w-4 animate-spin" />
                HealthScope AI is preparing a response...
              </div>
            ) : null}

            <div ref={endRef} />
          </div>

          <div className="border-t border-slate-200 px-6 py-5">
            <div className="mb-4 flex flex-wrap gap-2">
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 transition hover:border-brand-200 hover:bg-brand-50/50 hover:text-brand-700"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form
              className="flex flex-col gap-3 rounded-[28px] border border-slate-200 bg-slate-50 p-3 sm:flex-row"
              onSubmit={(event) => {
                event.preventDefault();
                handleSend();
              }}
            >
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask HealthScope AI to analyze symptoms, draft a report, or explain your weekly trend..."
                className="min-h-[56px] flex-1 resize-none rounded-[20px] border border-transparent bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-brand-300 focus:ring-4 focus:ring-brand-100"
              />
              <button type="submit" className={buttonClasses({ variant: 'primary', size: 'lg', className: 'sm:self-end' })}>
                <Send className="h-4 w-4" />
                Send
              </button>
            </form>
          </div>
        </Card>

        <div className="space-y-5">
          <Card>
            <p className="text-sm font-medium text-brand-700">Health summary snapshot</p>
            <h3 className="mt-2 text-xl font-semibold text-slate-900">
              {user.firstName} {user.lastName}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Health score {healthScore}/100 • {activeSymptoms.length} active symptoms
            </p>

            <div className="mt-5 grid gap-3">
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-wide text-slate-400">Blood pressure</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">{latestVitals.bloodPressure}</p>
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-wide text-slate-400">Sugar level</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">{latestVitals.sugarLevel} mg/dL</p>
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-wide text-slate-400">Resting heart rate</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">{latestVitals.restingHeartRate} bpm</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <p className="text-base font-semibold text-slate-900">Recent focus</p>
                <p className="text-sm text-slate-500">Goal-aligned coaching summary</p>
              </div>
            </div>

            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              {user.healthGoals.map((goal) => (
                <li key={goal} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-brand-500" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-[24px] border border-brand-100 bg-brand-50/70 px-4 py-4">
              <p className="text-sm font-semibold text-slate-900">Latest report</p>
              <p className="mt-1 text-sm text-slate-500">
                {latestReport ? `${latestReport.title} • ${latestReport.riskLevel} risk` : 'No report generated yet'}
              </p>
            </div>

            <Link to="/reports" className={buttonClasses({ variant: 'secondary', size: 'md', className: 'mt-5 w-full' })}>
              <Sparkles className="h-4 w-4" />
              View reports
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
