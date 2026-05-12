# AI Spend Audit

A production-ready SaaS platform that helps startups and engineering teams analyze and reduce their AI tool spending.

## Tech Stack
* **Frontend**: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Zustand, React Hook Form
* **Backend**: Node.js, Express.js, MongoDB (Mongoose), Vitest

## Features
* Modern, premium landing page
* Dynamic AI audit form with local storage persistence
* Rule-based audit engine for finding overlaps and overspending
* OpenAI-powered personalized summaries
* Shareable report dashboard

## Running Locally

### Backend
1. `cd backend`
2. `npm install`
3. Setup `.env` (MONGODB_URI, OPENAI_API_KEY)
4. `npm run dev`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`

### Testing
Run `npm test` inside the backend directory.
