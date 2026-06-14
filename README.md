# Roadmaply

Roadmaply is a student career planning web app that turns a career goal into a clear study roadmap. A student enters their course, current skills, career goal, timeline, learning style, and notes. The app creates skill gaps, a 30, 60, and 90 day plan, portfolio project ideas, interview preparation steps, next actions, and learning resources.

The visible product is called Roadmaply. The original project was built for the Microsoft Agents League Hackathon as a student-friendly reasoning agent demo, but the UI is designed to feel like a real public product instead of showing technical implementation details to normal users.

## Why I Built It

Career planning can feel confusing for students. It is easy to know the job title you want, but harder to know what to learn this month, what to build, and how to show progress. I wanted Roadmaply to make that next step feel more practical.

## Problem Statement

Students often get broad advice from search results, job boards, or chatbots. Roadmaply focuses on turning a personal profile into a structured workspace:

- Skill gaps
- 30, 60, and 90 day roadmap
- Portfolio proof
- Interview readiness
- Learning resources
- Next actions

## Features

- Profile form for course, skills, career goal, timeline, learning style, and notes.
- Example profile for a Junior Data Analyst path.
- Tabbed result workspace with Overview, Roadmap, Projects, and Resources.
- Skill gap chips and top next actions.
- 30, 60, and 90 day timeline.
- Portfolio project cards with proof outputs.
- Interview preparation checklist.
- Learning resource/source cards.
- Light and dark theme toggle stored in `localStorage`.
- Works locally without API keys.

## How The Agent Works

The API route lives in `app/api/generate-roadmap/route.ts`. It calls `lib/generateRoadmap.ts`, which:

1. Reads the student profile.
2. Retrieves useful resources through the knowledge layer.
3. Uses Azure OpenAI or OpenAI if environment variables are available.
4. Falls back to a realistic local generated response if no AI key is available.
5. Returns a structured roadmap object for the UI.

## Microsoft Foundry IQ Connection

The project includes a Foundry IQ-ready architecture in `lib/foundryIq.ts`.

The adapter is written so the app can connect to a Foundry IQ Knowledge Base or Azure AI Search-style endpoint when these environment variables are available:

- `FOUNDRY_IQ_ENDPOINT`
- `FOUNDRY_IQ_API_KEY`
- `FOUNDRY_IQ_KNOWLEDGE_BASE`

If those variables are missing, the app uses `lib/demoKnowledgeBase.ts`, which contains a small local demo knowledge base with student and career learning resources. This keeps the project runnable during local demos while still showing the same grounding idea.

Foundry IQ can connect structured and unstructured knowledge sources into knowledge bases. In a larger version of Roadmaply, those sources could include university course catalogs, career services guides, role descriptions, alumni advice, and training resources.

The UI intentionally avoids showing technical implementation details like keys, adapters, or fallback wording to normal users. Those details stay in the code and documentation.

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- App Router
- Simple API route
- No database
- No authentication

## How To Run Locally

```bash
npm install
npm run dev
```

Open:

```bash
http://localhost:3000
```

## Environment Variables

Copy `.env.example` to `.env.local` if you want to add keys.

```bash
cp .env.example .env.local
```

The app works without any variables.

Optional variables:

- `OPENAI_API_KEY`
- `OPENAI_MODEL`
- `AZURE_OPENAI_ENDPOINT`
- `AZURE_OPENAI_API_KEY`
- `AZURE_OPENAI_DEPLOYMENT`
- `AZURE_OPENAI_API_VERSION`
- `FOUNDRY_IQ_ENDPOINT`
- `FOUNDRY_IQ_API_KEY`
- `FOUNDRY_IQ_KNOWLEDGE_BASE`

## Demo Example

Use the example button in the form:

- Course: Data Analytics
- Current skills: Excel, basic SQL, Power BI, Python basics
- Goal: Junior Data Analyst
- Timeline: 6 months
- Learning style: practical projects

The app should generate a roadmap with skill gaps, study phases, portfolio projects, interview prep, next actions, and learning resources.

## What I Learned

I learned how to keep the product experience separate from the technical architecture. The visible website should feel useful and simple for students, while the code still keeps the hackathon requirements and Foundry IQ-ready knowledge layer in place.

## Future Improvements

- Connect a real Foundry IQ Knowledge Base.
- Add saved roadmaps for students.
- Let students export the roadmap as a PDF.
- Add more career-specific templates.
- Let users rate whether the roadmap was useful.
- Add university-specific resources if a school provides trusted data.
