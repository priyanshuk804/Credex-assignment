# Architecture

The application is split into two primary services:

## Frontend (Next.js)
Built with Next.js App Router for optimal performance and SEO.
* `/`: Landing page with Framer Motion animations.
* `/audit`: The main tool input form using `react-hook-form` and `zod` for complex dynamic array validation. Uses `zustand` to persist data in local storage so users don't lose progress if they refresh.
* `/results/[slug]`: Dashboard displaying the calculated savings and AI summary.

## Backend (Express.js)
A modular REST API using ES Modules.
* **Controllers**: Handles request/response cycle.
* **Services**: 
  * `AuditEngine`: Contains the core logic to parse an array of tools, compare them against `src/data/pricing.js`, and generate savings recommendations.
  * `AIService`: Connects to OpenAI to generate a natural language summary of the findings.
* **Models**: Mongoose schemas for `Lead`, `Audit`, `AuditTool`, and `SharedReport`.

## Deployment Strategy
* Frontend: Deployed on Vercel for zero-config Next.js hosting.
* Backend: Deployed on Render/Railway using Node.js environment.
* Database: Hosted on MongoDB Atlas.
