# Saudi AI Personal Twin — MVP

A minimal Next.js project (App Router) with:
- Landing page (Arabic-first)
- Apply form (15 questions)
- Twin Mall and example Dr. Layla page
- API routes: /api/create-twin (mock DB), /api/chat (OpenAI-ready or fallback mock)

## Quick Start
1) Install Node.js LTS (https://nodejs.org) and Visual Studio Code (NOT Visual Basic).
2) In VS Code: Terminal → New Terminal.
3) Run:
   ```bash
   npm install
   npm run dev
   ```
   Open http://localhost:3000

## Deploy (Vercel)
- Create a Vercel account, import this project, add env var OPENAI_API_KEY.
- Click Deploy.

## Notes
- The chat uses a safe, Arabic-first system prompt with a medical disclaimer.
- If OPENAI_API_KEY is not set, the API replies with a simple canned response so the demo works.
