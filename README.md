<div align="center">

# 🍕 Bella Napoli — Italian Restaurant Chatbot

### *Buonasera! Meet **Luca**, your digital waiter.*

A full-stack conversational ordering assistant for **Bella Napoli** — built with React, Node.js, and real-time Socket.IO.  
Guide guests from **menu browse** → **order** → **service type** → **confirmation**, with a warm Italian-trattoria UI.

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4-010101?style=flat-square&logo=socketdotio&logoColor=white)](https://socket.io/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=flat-square&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)

[Live Demo](#-demo) · [Features](#-features) · [Quick Start](#-quick-start) · [PrL Submission](#-prl-university-submission) · [Deploy](#-deployment)

</div>

---

## 📋 PrL university submission

Required files for professor submission (see **SETUP_MANUAL.md** for full steps):

| File | Purpose |
|------|---------|
| **`contributions.xlsx`** | 4 group members — names, IDs, responsibilities *(fill placeholders)* |
| **`url.txt`** | Public HTTPS chatbot URL *(update after Azure deploy)* |
| **`SETUP_MANUAL.md`** | Offline install & usage |
| **`client/`** | Frontend (React) |
| **`server/`** | Backend (Node.js + Express + Socket.IO) |

**Do not commit:** `node_modules/`, `.env`, `.env.txt`, API keys, Azure passwords.

---

## ✨ Highlights

| | |
|---|---|
| 🤖 **Luca bot engine** | Rule-based intent matching with multi-stage order flow (not a black-box LLM — predictable, fast, free to run) |
| ⚡ **Real-time chat** | Socket.IO with automatic **HTTP fallback** when WebSocket is unavailable (e.g. serverless) |
| 🍝 **Full order journey** | Pizzas, pasta, drinks, desserts → quantity → service (dine-in / takeaway / delivery) → contact → confirm |
| 🎯 **Quick replies** | One-tap chips: Menu, Pizza, Pasta, Drinks, Dessert, Bill |
| 📤 **Export chats** | Download the full conversation as JSON |
| 🎨 **Trattoria UI** | Custom cream/rust/green theme, typing indicator, connection badge, responsive layout |
| ☁️ **Azure-ready** | App Service + setup manual for PrL Task 2 (HTTPS) |

---

## 🖼 Demo

> Deploy the `client/` and `server/` folders to Vercel (see [Deployment](#-deployment)).

**Try saying:**

```
hi
show me the menu
I want Margherita
yes
dine in
```

Or tap the quick-reply buttons — Luca understands natural phrases in **English** and Italian greetings like *ciao*, *buonasera*.

---

## 🏗 Architecture

```mermaid
flowchart LR
  subgraph Client["React + Vite (client/)"]
    UI[Chat UI]
    Socket[Socket.IO Client]
    HTTP[HTTP Fallback]
  end

  subgraph Server["Node + Express (server/)"]
    API[REST /api/chat]
    IO[Socket.IO Server]
    Luca[Luca Engine]
    Store[Session Store]
  end

  UI --> Socket
  UI --> HTTP
  Socket -->|user_message| IO
  HTTP -->|POST| API
  IO --> Luca
  API --> Luca
  Luca --> Store
  Luca -->|bot_message| IO
  API -->|JSON reply| HTTP
```

```
italian-chatbot/
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── components/     # Chat UI, navbar, quick replies, export modal
│   │   ├── hooks/          # useSocket — WebSocket + HTTP fallback
│   │   ├── config/         # Backend URL resolution
│   │   └── utils/          # Session ID, export, chat API helpers
│   └── vercel.json
│
└── server/                 # Express + Socket.IO backend
    ├── bot/
    │   ├── lucaEngine.js   # Conversation logic & order state machine
    │   ├── sessionStore.js # Per-session memory (in-memory)
    │   └── intents.json    # Menu, keywords, chip phrases, fallbacks
    ├── server.js           # HTTP routes + Socket handlers
    └── vercel.json
```

---

## 🍷 Features

### Conversational ordering (Luca)

Luca runs a **stage-based state machine** — each user session remembers cart, service type, and contact details:

| Stage | What Luca does |
|-------|----------------|
| `pick_item` | Browse menu, add pizzas/pasta by name |
| `item_qty` | Ask quantity for selected dish |
| `more_items` | Add another item or continue |
| `drinks` / `desserts` | Upsell beverages & sweets (skippable) |
| `service` | Dine-in, takeaway, or delivery |
| `name` / `phone` / `address` | Collect guest details (address for delivery) |
| `confirm` | Show order summary & confirm |

**Smart behaviour:**

- Global intents work in any stage (*menu*, *bill*, category lists)
- Soft fallbacks after misunderstandings; hard reset after 4 failed attempts
- Bilingual-friendly keywords (`ciao`, `sì`, `buonasera`, etc.)
- Menu data driven by `server/bot/intents.json` — easy to edit without touching engine code

### Frontend

- Live **connection status** badge (Connected / Connecting / Offline)
- **Typing indicator** while Luca “thinks”
- **Quick reply chips** synced with backend intent phrases
- **Reset conversation** (new session ID + server state cleared)
- **Export** full chat history to `bella_napoli_chat.json`
- Markdown-style formatting in bot bubbles (`**bold**`, `*italic*`)

### Backend

- `GET /health` — uptime checks
- `POST /api/chat` — stateless HTTP chat (serverless-friendly)
- `POST /api/reset` — reset session
- Socket events: `user_message`, `bot_message`, `reset_conversation`
- CORS enabled for cross-origin frontend

---

## 🍕 Menu (default)

Configured in `server/bot/intents.json`:

| Category | Items |
|----------|--------|
| **Pizzas** | Margherita, Pepperoni, Quattro Formaggi, Diavola, Funghi |
| **Pasta** | Spaghetti Carbonara, Penne Arrabiata, Lasagna, Spaghetti Bolognese |
| **Drinks** | House Red Wine, Sparkling Water, Italian Cola, Prosecco |
| **Desserts** | Tiramisu, Vanilla Gelato, Panna Cotta |

Edit this file to change dishes, keywords, or chip button text.

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) **18+**
- npm

### 1. Clone

```bash
git clone https://github.com/Waqas56jb/italianchatbot.git
cd italianchatbot
```

### 2. Backend

```bash
cd server
npm install
cp .env.example .env
npm start
```

Server runs at **http://localhost:3000**

### 3. Frontend

```bash
cd client
npm install
cp .env.example .env
# Point to local backend:
# VITE_SOCKET_URL=http://localhost:3000
npm run dev
```

Open the URL Vite prints (usually **http://localhost:5173**).

---

## 🔐 Environment variables

| Variable | Where | Description |
|----------|--------|-------------|
| `PORT` | `server/.env` | API port (default `3000`) |
| `VITE_SOCKET_URL` | `client/.env` | Backend URL for Socket.IO & HTTP fallback |

**Example `server/.env`:**

```env
PORT=3000
```

**Example `client/.env` (local):**

```env
VITE_SOCKET_URL=http://localhost:3000
```

**Example `client/.env` (production):**

```env
VITE_SOCKET_URL=https://your-backend.vercel.app
```

> ⚠️ **Never commit `.env` files.** They are excluded in `.gitignore`. Use `.env.example` as a template only.

---

## 📡 API reference

### REST

| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| `GET` | `/` | — | Service info JSON |
| `GET` | `/health` | — | `{ "status": "healthy" }` |
| `POST` | `/api/chat` | `{ "message": "hi", "sessionId": "optional" }` | Bot reply payload |
| `POST` | `/api/reset` | `{ "sessionId": "optional" }` | Reset + welcome message |

**Reply shape:**

```json
{
  "sender": "bot",
  "message": "Buonasera! ...",
  "text": "Buonasera! ...",
  "timestamp": "2026-05-20T12:00:00.000Z",
  "time": "12:00 PM"
}
```

### Socket.IO

| Event | Direction | Payload |
|-------|-----------|---------|
| `user_message` | Client → Server | `{ "message": "..." }` |
| `bot_message` | Server → Client | Bot reply payload (see above) |
| `reset_conversation` | Client → Server | — |

**Handshake query:** `?sessionId=<uuid>` (auto-generated on client if omitted)

---

## ☁ Deployment

**Task 2 (required):** deploy to **Microsoft Azure** with HTTPS. Full steps are in **[SETUP_MANUAL.md](./SETUP_MANUAL.md)** §5.

1. Deploy **`server/`** to **Azure App Service** (Node.js, WebSockets on).
2. Set **`BACKEND_PRODUCTION`** in `client/src/config/api.js` to your Azure backend URL.
3. Build & deploy **`client/`** (Static Web App or App Service).
4. Update **`url.txt`** with your public frontend URL.

Default placeholder backend URL: `https://bella-napoli-api.azurewebsites.net` (replace after deploy).

---

## 🛠 Scripts

### Server (`server/`)

| Command | Action |
|---------|--------|
| `npm start` | Start Express + Socket.IO |

### Client (`client/`)

| Command | Action |
|---------|--------|
| `npm run dev` | Vite dev server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build |

---

## 🔒 Security

- `.env`, `.env.local`, and `.env.*` are gitignored (except `.env.example`)
- No API keys required for the rule-based Luca engine
- Session data is **in-memory** — resets when the server restarts (fine for demos; use Redis/DB for production persistence)

---

## 🧩 Customization

1. **Menu & phrases** → edit `server/bot/intents.json`
2. **Conversation logic** → `server/bot/lucaEngine.js`
3. **Branding & colours** → `client/src/App.css` (`--rust`, `--cream`, etc.)
4. **Welcome message** → `client/src/App.jsx` (`WELCOME_MESSAGE`)
5. **Production backend URL** → `client/src/config/api.js` (`BACKEND_PRODUCTION`)

---

## 📄 License

This project is open source. Feel free to fork, customize the menu, and deploy for your own ristorante.

---

<div align="center">

**Fatto con ❤️ per Bella Napoli**

*Buon appetito!* 🍝🍷

</div>
