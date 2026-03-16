# HealthScope AI

A clean, hackathon-ready health AI web application built with **React + Vite + Tailwind CSS + Recharts**.

## Features

- Login page with clean medical-tech branding
- Dashboard with health summary cards and chart previews
- AI chat workspace with previous chats and report shortcuts
- Health data entry tabs for profile, symptoms, vitals, lifestyle, and medicines
- Reports list with detailed modal view and download UI
- Analytics page with trends, timeline, and KPI cards
- Mock data + local storage persistence for demo mode
- Backend-ready service structure for future OpenAI/API integration

## Quick start

```bash
npm install
npm run dev
```

## Backend-ready notes

The project uses `src/services/openai.js` as a safe integration point for AI features.

Replace the mock logic with calls to your backend, for example:

- `POST /api/ai/summarize-symptoms`
- `POST /api/ai/analyze-health`
- `POST /api/ai/generate-report`

Do **not** place secret API keys in the frontend.

## Suggested structure

```text
healthscope-ai/
├── server/                 # backend contract notes
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── services/
│   └── utils/
├── .env.example
└── package.json
```

## Demo behavior

- Auth is mocked locally.
- AI responses are simulated through placeholder service functions.
- App state is stored in browser local storage so the demo survives refreshes.

## Medical disclaimer

HealthScope AI is for informational support only and is **not** a replacement for professional medical advice, diagnosis, or treatment.
