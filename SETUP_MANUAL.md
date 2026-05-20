# Setup Manual — Bella Napoli Chatbot

Offline installation and usage. No cloud URLs are required for local run.

---

## 1. Project structure

| Folder / file | Role |
|---------------|------|
| `client/` | Frontend — React, chat UI |
| `server/` | Backend — Node.js, Express, Socket.IO, `intents.json` |
| `contributions.xlsx` | Group members |
| `url.txt` | Local app URL (`http://localhost:5173`) |
| `SETUP_MANUAL.md` | This file |

Do not commit `node_modules/`, `.env`, `.env.txt`, or API keys.

---

## 2. Prerequisites

- Node.js 18 or newer
- npm
- Git

---

## 3. Installation

### Backend

```bash
cd server
npm install
cp .env.example .env
npm start
```

Server: `http://localhost:3000`  
Health: `http://localhost:3000/health`  
Postman: `POST http://localhost:3000/api/chat` body `{"message": "hi"}`

### Frontend

Second terminal:

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`

### Environment variables

| Variable | File | Example |
|----------|------|---------|
| `PORT` | `server/.env` | `3000` |
| `VITE_SOCKET_URL` | `client/.env` | `http://localhost:3000` |

---

## 4. Usage

1. Start server (`npm start` in `server/`).
2. Start client (`npm run dev` in `client/`).
3. Chat via UI or Postman on `/api/chat` and `/api/reset`.
4. Export conversation as JSON from the navbar.
5. Reset clears UI and server session.

---

## 5. Submission checklist

- [ ] `contributions.xlsx` — 4 members filled in
- [ ] `url.txt` — `http://localhost:5173` for local demo (or your team deploy URL later)
- [ ] No `node_modules/` in Git
- [ ] No `.env` or API keys in Git
- [ ] Each member ≥4 commits/week, ≥4 weeks, `@th-deg.de` email

---

## 6. Troubleshooting

| Problem | Solution |
|---------|----------|
| Chat offline | Start server first; `VITE_SOCKET_URL=http://localhost:3000` in `client/.env` |
| Port in use | Change `PORT` in `server/.env` |
