# InterviewIQ

> AI-powered interview question generator

## What It Does

Enter any job title and get three thoughtful, role-specific interview questions — each with:
- **Category** (Behavioral, Situational, Competency, etc.)
- **Question** tailored to the role
- **Rationale** explaining what the question reveals
- **Evaluation criteria** for the interviewer

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| AI | Gemini 2.0 Flash via REST API |
| Deployment | Vercel-compatible |

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/Leeyah-123/meloassociates-assessment.git
cd meloassociates-assessment
pnpm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Then edit `.env.local` and add your Gemini API key:

```
GEMINI_API_KEY=your_key_here
```

Get a free API key at [Google AI Studio](https://aistudio.google.com/apikey).

### 3. Run locally

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | ✅ Yes | Your Google Gemini API key. **Never expose this client-side.** |

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── generate-questions/
│   │       └── route.ts         # POST endpoint — calls Gemini server-side
│   ├── globals.css              # Global design system
│   ├── layout.tsx               # Root layout with SEO metadata
│   └── page.tsx                 # Main page
├── components/
│   ├── ErrorMessage.tsx         # Accessible error alert (role="alert")
│   ├── JobTitleForm.tsx         # Input form with proper labels
│   ├── LoadingSkeleton.tsx      # Animated skeleton loader
│   ├── QuestionCard.tsx         # Individual question card with copy
│   └── QuestionList.tsx         # Results list with regenerate button
├── hooks/
│   └── useQuestionGenerator.ts  # Async state hook
├── services/
│   └── gemini.ts               # Gemini API abstraction
├── types/
│   └── index.ts                # Shared TypeScript interfaces
└── utils/
    ├── buildPrompt.ts           # System/user prompt construction
    └── parseQuestions.ts        # AI response parsing & validation
```

## Architecture Decisions

- **API key stays server-side** — The Gemini key is only accessed in the Next.js API route, never shipped to the client.
- **Discriminated union state** — `GeneratorState` uses a status discriminant (`idle | loading | success | error`) for exhaustive, type-safe UI rendering.
- **Robust response parsing** — Handles Gemini wrapping JSON in markdown fences, validates each field individually.
- **Single responsibility components** — Each component has one clear job. Logic lives in the hook.
- **Accessibility-first** — `aria-live` region, `role="alert"`, skip links, focus-visible rings, 48px touch targets, reduced-motion support throughout.

## Deploying to Vercel

```bash
pnpm dlx vercel
```

Set `GEMINI_API_KEY` in your Vercel project's Environment Variables dashboard.

## License

MIT
