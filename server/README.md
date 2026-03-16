# Backend integration notes

This frontend is ready to connect to a small Node/Express, serverless, or edge backend.

Suggested endpoints:

- `POST /api/auth/login`
- `GET /api/user/profile`
- `POST /api/health/logs`
- `GET /api/health/logs`
- `POST /api/ai/summarize-symptoms`
- `POST /api/ai/analyze-health`
- `POST /api/ai/generate-report`
- `GET /api/reports`
- `GET /api/reports/:id`

Recommended responsibilities:

1. Store user profile and daily health logs
2. Proxy requests to OpenAI securely on the server
3. Persist reports and chat history
4. Add authentication, audit logging, and rate limits
5. Add medical and data privacy review before production use

This project keeps those integration points isolated in `src/services/`.
