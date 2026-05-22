# HelpDesk AI

An AI-powered customer support platform that answers customer questions from a business knowledge base, tracks conversations, and escalates unresolved issues to a human support team.

## Features

- AI chat widget for customer support
- Knowledge-base grounded answers
- Fallback response when the AI is unsure
- Admin dashboard for conversations, resolution rate, and common topics
- FAQ/article management UI
- Lead capture fields for customer name and email
- Prisma schema for organizations, users, knowledge articles, conversations, and messages
- API route that can call OpenAI when `OPENAI_API_KEY` is configured

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- Prisma
- PostgreSQL
- Zod
- OpenAI-compatible API call
- Vercel-ready deployment

## Environment Variables

Create a local `.env` file:

```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/helpdesk_ai?schema=public"
OPENAI_API_KEY="your-openai-api-key"
AUTH_SECRET="replace-with-a-secure-random-string"
NEXTAUTH_URL="http://localhost:3000"
```

The app still returns a grounded demo answer when `OPENAI_API_KEY` is not set.

## Getting Started

```bash
npm install
npm run prisma:generate
npm run dev
```

Open `http://localhost:3000`.

## Portfolio Pitch

HelpDesk AI demonstrates full-stack product development with AI integration, database modeling, support workflows, dashboard design, API validation, and a practical business use case.
# helpdesk-ai-
