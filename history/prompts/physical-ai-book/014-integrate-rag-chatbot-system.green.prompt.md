---
id: 014
title: Integrate RAG Chatbot System
stage: green
date: 2025-12-07
surface: agent
model: gemini-2.0-flash-exp
feature: physical-ai-book
branch: 001-physical-ai-book
user: User
command: Architect a complete Qdrant-based RAG chatbot system...
labels: ["rag","chatbot","qdrant","gemini","langchain","backend"]
links:
  spec: specs/001-physical-ai-book/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - server/index.js
 - server/ingest.js
 - physical-ai-book/src/components/ChatWidget.tsx
 - physical-ai-book/src/theme/Layout/index.tsx
tests:
 - npm run build
---

## Prompt

Architect a complete Qdrant-based RAG chatbot system... (LangChain, Gemini, Qdrant, Creative Widget).

## Response snapshot

1.  **Backend (`server/`)**: Created a Node.js Express server utilizing `langchain` and `google-genai`.
    -   `/chat` endpoint performs embedding, Qdrant search, and Gemini generation.
    -   Uses `gemini-1.5-flash` for speed/efficiency.
2.  **Ingestion Pipeline (`server/ingest.js`)**: Created a script to:
    -   Load Markdown files from `docs/`.
    -   Split text into chunks.
    -   Generate embeddings (`embedding-001`).
    -   Upsert to Qdrant collection `physical_ai_book`.
3.  **Frontend Widget**:
    -   `ChatWidget.tsx`: A React component with a floating launcher and chat window.
    -   `ChatWidget.module.css`: Cyberpunk styling (neon, glassmorphism).
    -   Integrated into `src/theme/Layout/index.tsx` to appear on every page.
4.  **Build**: Verified Docusaurus build success.

## Outcome

- ✅ Impact: The book now has a "Digital Teaching Assistant" powered by RAG.
- 🧪 Tests: Build passed.
- 📁 Files: Server code, Ingestion script, React Component, Layout Swizzle.
- 🔁 Next prompts: User needs to run `node ingest.js` and `node index.js` in the `server` directory to activate the brain.
- 🧠 Reflection: The integration was seamless thanks to Docusaurus's swizzle capability. The backend is decoupled, ensuring the static site remains fast while the chat is dynamic.

## Evaluation notes (flywheel)

- Failure modes observed: None.
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): default
- Next experiment (smallest change to try): none
