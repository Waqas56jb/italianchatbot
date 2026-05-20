# Bella Napoli — Italian Restaurant Chatbot

Conversational ordering assistant for Bella Napoli — React, Node.js, Socket.IO.

## Submission files

| File | Purpose |
|------|---------|
| `contributions.xlsx` | Group members |
| `url.txt` | Local URL `http://localhost:5173` |
| `SETUP_MANUAL.md` | Install and run offline |
| `client/` | Frontend |
| `server/` | Backend |

Do not commit `node_modules/`, `.env`, or API keys.

## Highlights

- Luca bot — keyword intents, multi-stage order flow
- Socket.IO with HTTP fallback
- Export JSON, reset, timestamps, quick replies
- 9 React components, responsive UI

## Structure

```
italian-chatbot/
├── client/
│   └── src/
│       ├── components/
│       ├── hooks/
│       ├── config/
│       └── utils/
└── server/
    ├── bot/
    │   ├── lucaEngine.js
    │   ├── sessionStore.js
    │   └── intents.json
    └── server.js
```

## Quick start

Backend:

```bash
cd server
npm install
cp .env.example .env
npm start
```

Frontend:

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173` (backend on `http://localhost:3000`).

## Environment

| Variable | Where | Value |
|----------|--------|--------|
| `PORT` | `server/.env` | `3000` |
| `VITE_SOCKET_URL` | `client/.env` | `http://localhost:3000` |

## API

| Method | Endpoint |
|--------|----------|
| GET | `/health` |
| POST | `/api/chat` |
| POST | `/api/reset` |

Socket: `user_message`, `bot_message`, `reset_conversation`

## Scripts

| Folder | Command |
|--------|---------|
| server | `npm start` |
| client | `npm run dev` / `npm run build` |
