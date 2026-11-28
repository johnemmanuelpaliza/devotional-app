# Decisions

## 001: Next.js + TypeScript + PostgreSQL
- **Context:** Needed a secure server-side environment for the AI API key and database, along with strong type safety.
- **Decision:** Next.js (App Router) + TypeScript + PostgreSQL.
- **Why:** Keeps both frontend and backend in a single unified project, while TypeScript catches errors at compile time before runtime.
- **Trade-off:** Steeper learning curve compared to a traditional React + Express setup.
