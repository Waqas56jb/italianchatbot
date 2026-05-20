# Italian Chatbot (Luca)

Italian restaurant chatbot with React (Vite) frontend and Node.js + Socket.IO backend.

## Setup

### Server

```bash
cd server
npm install
cp .env.example .env
# Edit .env and set OPENAI_API_KEY
npm start
```

### Client

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

## Deploy

- Backend: `server/` (Vercel)
- Frontend: `client/` (Vercel)

Do not commit `.env` files — they are listed in `.gitignore`.
