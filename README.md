# Canary Studio

Canary Studio is a production-oriented AI studio foundation built with Next.js, TypeScript, Tailwind, Drizzle, PostgreSQL, and Auth.js.

This milestone focuses on depth:

- authenticated sessions with login, signup, and guest access
- typed persistence models and SQL migrations
- a project-centric workspace model
- a real asset library with lifecycle controls
- provider management through a reusable Provider SDK
- an end-to-end mock generation pipeline routed through the execution engine

## Stack

- Next.js App Router
- React 19
- TypeScript
- Tailwind CSS
- Auth.js (`next-auth`)
- Drizzle ORM
- PostgreSQL or in-memory local preview mode
- Vitest

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment variables:

```bash
DATABASE_URL=postgres://user:password@localhost:5432/canary
AUTH_SECRET=replace-with-a-long-random-secret
```

`DATABASE_URL` is optional for local preview mode. When omitted, Canary Studio runs against a seeded in-memory repository. Production use should configure PostgreSQL.

3. Start the app:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

Default local credentials:

- email: `demo@canary.studio`
- password: `demo12345`

Guest mode is available from the login screen.

## Database

The schema lives in [db/schema.ts](/Users/dontjudge/Documents/New%20project/db/schema.ts) and the initial SQL migration lives in [db/migrations/0001_initial.sql](/Users/dontjudge/Documents/New%20project/db/migrations/0001_initial.sql).

Core tables:

- `users`
- `projects`
- `assets`
- `workflows`
- `generations`
- `providers`
- `settings`
- `api_keys`
- `project_versions`
- `project_chats`
- `project_exports`

## Product Surfaces

- `/images`
  End-to-end generation workflow using mock providers and background job progress.
- `/assets`
  Searchable asset library with folder organization, drag-and-drop moves, favorite/archive/delete actions, and metadata previews.
- `/projects`
  Project system with notes autosave, versions, workflows, assets, chat history, exports, duplication, archiving, and template creation.
- `/settings`
  Provider manager with API-key storage, capability/model metadata, pricing, limits, health, and user settings.

## Architecture

Architecture documentation is in [docs/architecture.md](/Users/dontjudge/Documents/New%20project/docs/architecture.md).

## Quality Gates

Run before shipping:

```bash
npm run lint
npm run test
npm run build
```
