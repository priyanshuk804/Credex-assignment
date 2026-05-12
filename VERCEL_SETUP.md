# Vercel Deployment Instructions

The project has been configured for Vercel deployment. You have two options for deploying:

## Option 1: Unified Deployment (Recommended)
This uses the root `vercel.json` to deploy both the frontend and backend as a single Vercel project.

1.  Push your code to GitHub.
2.  Import the repository into Vercel.
3.  **DO NOT** change the "Root Directory" setting (leave it as the repo root).
4.  Add the following **Environment Variables**:
    *   `MONGODB_URI`: Your MongoDB connection string.
    *   `OPENAI_API_KEY`: Your OpenAI API key.
    *   `NEXT_PUBLIC_API_URL`: Set to `/api` (this tells the frontend to use the same domain).
    *   `FRONTEND_URL`: Set to your deployed Vercel URL (e.g., `https://your-project.vercel.app`).
    *   `RESEND_API_KEY`: (If you use email features).

## Option 2: Separate Projects
If you prefer to keep the frontend and backend as separate Vercel projects:

1.  **Backend Project**:
    *   Set "Root Directory" to `backend`.
    *   Set Environment Variables: `MONGODB_URI`, `OPENAI_API_KEY`, `FRONTEND_URL`.
2.  **Frontend Project**:
    *   Set "Root Directory" to `frontend`.
    *   Set Environment Variable: `NEXT_PUBLIC_API_URL` to the URL of your deployed backend project.

## Local Testing
To test the production-ready configuration locally:
1.  In `backend`: `npm run dev`
2.  In `frontend`: `npm run dev`
    *   Ensure you have a `.env.local` in `frontend` with `NEXT_PUBLIC_API_URL=http://localhost:5000`.
