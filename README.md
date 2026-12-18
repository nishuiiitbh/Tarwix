# Tarwix: Multi-Agent AI Platform

Tarwix is an AI assistant built on a **microservices architecture**. A **LangGraph router** reads each request and sends it to the right specialist agent: chat, web search, coding, PDF Q&A (RAG), PPT/PDF generation, or image analysis.

## Features

- **Agent router (LangGraph):** an uploaded PDF goes to the RAG agent and an image goes to the image analyser. For everything else an LLM picks the best agent. The user can also choose an agent manually.
- **8 agents:** chat, search (Tavily), coding, PDF generation, PDF RAG, PPT generation, image analysis and vision
- **RAG over PDFs:** documents are split into chunks, embedded and stored in **Qdrant**, then the relevant chunks are retrieved for each question
- **Generated files:** PDFs (`pdfkit`) and slides (`pptxgenjs`) are stored on **AWS S3** and shared with pre-signed URLs
- **Auth:** Google sign-in with Firebase, verified on the server, with **Redis-backed sessions** checked at the API gateway
- **Billing:** Razorpay orders and payment verification
- **Frontend:** chat UI with Markdown, syntax-highlighted code, a Monaco code editor and an artifact panel

## Architecture

```text
React (Vite) ──► API Gateway (Express + express-http-proxy, session check via Redis)
                   ├── /api/auth     ► Auth service     (Firebase Admin, MongoDB, Redis)
                   ├── /api/chat     ► Chat service     (conversations & messages, MongoDB)
                   ├── /api/agent    ► Agent service    (LangGraph, LangChain, Qdrant, S3)
                   └── /api/billing  ► Billing service  (Razorpay)
```

Each service has its own `Dockerfile`. A **GitHub Actions** workflow builds every service image and pushes it to **AWS ECR** on each push to `main`.

## Tech Stack

| Area | Tech |
|---|---|
| Frontend | React, Vite, Redux Toolkit, Tailwind CSS, Monaco Editor, react-markdown |
| Backend | Node.js, Express, microservices behind an API gateway |
| AI | LangGraph, LangChain, Google Gemini, Groq, OpenRouter, Tavily search |
| Data | MongoDB (Mongoose), Qdrant vector DB, Redis |
| Cloud / DevOps | Docker, AWS S3, AWS ECR, GitHub Actions |
| Auth & payments | Firebase Auth, Razorpay |

## Project Structure

```text
tarwix/
├── frontend/                 # React app
├── backend/
│   ├── gateway/              # API gateway + auth middleware
│   ├── shared/redis/         # shared Redis client
│   └── services/
│       ├── auth/
│       ├── chat/
│       ├── agent/            # graph/ (router, state) + agents/
│       └── billing/
└── .github/workflows/deploy.yml
```

## Environment Variables

| Service | Variables |
|---|---|
| Gateway | `PORT`, `FRONTEND_URL`, `AUTH_SERVICE`, `CHAT_SERVICE`, `AGENT_SERVICE`, `BILLING_SERVICE`, `REDIS_URL` |
| Auth / Chat | `PORT`, `MONGODB_URI`, `REDIS_URL` |
| Agent | `PORT`, `MONGODB_URI`, `QDRANT_URL`, `AWS_REGION`, `AWS_BUCKET_NAME`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_KEY`, plus LLM / Tavily API keys |
| Billing | `PORT`, `MONGODB_URI`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` |
| Frontend | `VITE_SERVER_URL`, `VITE_FIREBASE_API_KEY`, `VITE_RAZORPAY_KEY_ID` |

## Run Locally

```bash
# start each backend service (gateway, auth, chat, agent, billing)
cd backend/services/auth && npm install && npm run dev
# ...repeat for the other services and backend/gateway

# frontend
cd frontend && npm install && npm run dev
```

You need running instances of MongoDB, Redis and Qdrant.
