# Setup Manual — Bella Napoli Chatbot (PrL Submission)

This document describes **offline installation and usage** of the project.  
It matches the university submission requirements (no secrets in the repository).

---

## 1. Project structure

| Folder / file | Role |
|---------------|------|
| **`client/`** | **Frontend** — React (HTML5 + CSS + Bootstrap), chat UI |
| **`server/`** | **Backend** — Node.js + Express + Socket.IO + keyword bot (`intents.json`) |
| **`contributions.xlsx`** | Group members: names, student IDs, responsibilities |
| **`url.txt`** | Public HTTPS URL of the deployed chatbot (update after Azure deploy) |
| **`SETUP_MANUAL.md`** | This file |

**Important:** Do **not** commit `node_modules/`, `.env`, `.env.txt`, or any API keys.

---

## 2. Prerequisites

- **Node.js** 18 LTS or newer ([https://nodejs.org](https://nodejs.org)) — project uses Node **24.14.0 LTS** per assignment
- **npm** (included with Node.js)
- **Git**
- For deployment (Task 2): **Microsoft Azure for Students** — [https://azure.microsoft.com/en-us/free/students/](https://azure.microsoft.com/en-us/free/students/)

---

## 3. Offline installation

### 3.1 Clone the repository

```bash
git clone https://github.com/Waqas56jb/italianchatbot.git
cd italianchatbot
```

### 3.2 Backend (`server/`)

```bash
cd server
npm install
```

Create a local environment file ( **not** committed to Git):

```bash
cp .env.example .env
```

Edit `server/.env` if needed:

```env
PORT=3000
```

Start the backend:

```bash
npm start
```

You should see: `Server running on port 3000`

- Health check: [http://localhost:3000/health](http://localhost:3000/health)
- REST chat (Postman): `POST http://localhost:3000/api/chat` with body `{"message": "hi"}`

### 3.3 Frontend (`client/`)

Open a **second terminal**:

```bash
cd client
npm install
cp .env.example .env
```

Edit `client/.env` for local development:

```env
VITE_SOCKET_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Open the URL shown by Vite (usually **http://localhost:5173**).

### 3.4 Environment variables (summary)

| Variable | Location | Purpose | Committed? |
|----------|----------|---------|------------|
| `PORT` | `server/.env` | Backend port | **No** |
| `VITE_SOCKET_URL` | `client/.env` | Backend URL for dev/build | **No** |

Use only `.env.example` files in Git — copy to `.env` locally.

---

## 4. Usage (offline)

1. Start **server** first (`npm start` in `server/`).
2. Start **client** (`npm run dev` in `client/`).
3. Use the chat: quick-reply buttons or type messages (e.g. `hi`, `menu`, `Margherita`).
4. **Export** — navbar → export conversation as JSON.
5. **Reset** — clears chat and server session.
6. **Backend-only test** — Postman `POST /api/chat` and `POST /api/reset` without opening the UI.

---

## 5. Task 2 — Deploy to Microsoft Azure (required)

The assignment requires a **public HTTPS URL** on **Azure** (not only Vercel).  
Use **Azure App Services** (preferred).

### 5.1 Deploy backend (Node.js API + Socket.IO)

1. Sign in to [Azure Portal](https://portal.azure.com).
2. **Create a resource** → **Web App**.
3. Settings:
   - **Runtime stack:** Node 18 LTS (or 20 LTS)
   - **Operating System:** Linux
   - **Region:** nearest to you
4. After creation → **Configuration** → **Application settings**:
   - `WEBSITE_NODE_DEFAULT_VERSION` = `~18`
   - `PORT` = `8080` (Azure often maps this automatically)
5. **Deployment Center** → deploy from GitHub/GitLab or ZIP:
   - Deploy contents of the **`server/`** folder (with `package.json`, `server.js`, `bot/`).
6. **General settings** → **Startup Command:**

   ```bash
   node server.js
   ```

7. Enable **Web sockets** (Configuration → General settings → Web sockets: **On**).
8. Note your backend URL, e.g. `https://bella-napoli-api.azurewebsites.net`.

### 5.2 Update backend URL in the frontend code

Edit **`client/src/config/api.js`** — set `BACKEND_PRODUCTION` to your Azure backend URL:

```javascript
export const BACKEND_PRODUCTION = "https://YOUR-BACKEND.azurewebsites.net";
```

### 5.3 Deploy frontend (static React build)

**Option A — Azure Static Web Apps (recommended for React)**

1. Build locally:

   ```bash
   cd client
   # Set backend URL for production build:
   set VITE_SOCKET_URL=https://YOUR-BACKEND.azurewebsites.net   # Windows CMD
   # export VITE_SOCKET_URL=https://YOUR-BACKEND.azurewebsites.net  # macOS/Linux
   npm run build
   ```

2. Deploy the `client/dist/` folder via Static Web App or a second Web App serving static files.

**Option B — Same Web App**  
Serve `client/dist` from Express (optional team setup).

### 5.4 Update `url.txt`

Replace the line in **`url.txt`** with your **public frontend URL** (HTTPS), e.g.:

```text
https://your-frontend.azurestaticapps.net
```

### 5.5 SSL/TLS

Azure App Service and Static Web Apps provide **HTTPS by default** — required by Task 2.

---

## 6. Submission checklist

- [ ] `contributions.xlsx` filled with **4 members** (name, student ID, responsibilities)
- [ ] `url.txt` contains the **live Azure frontend URL**
- [ ] `client/src/config/api.js` → `BACKEND_PRODUCTION` = Azure backend URL
- [ ] No `node_modules/` in Git
- [ ] No `.env`, `.env.txt`, or API keys in Git
- [ ] No Azure account passwords in Git
- [ ] Setup manual (this file) included
- [ ] Each member: **≥4 commits/week** for **≥4 weeks**, `@th-deg.de` email in Git

---

## 7. Troubleshooting

| Problem | Solution |
|---------|----------|
| Chat shows offline | Start `server/` first; check `VITE_SOCKET_URL` in `client/.env` |
| Socket fails on Azure | Enable Web sockets; HTTP fallback still works via `/api/chat` |
| CORS errors | Backend allows `origin: *` for development/demo |
| Port in use | Change `PORT` in `server/.env` |

---

## 8. Contact

For group responsibilities, see **`contributions.xlsx`**.

*Prof. Dr. Andreas Wölfl — Internet Technologies, Chatbot Project (PrL)*
