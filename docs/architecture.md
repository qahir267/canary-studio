# Canary Studio Architecture

## System Overview

Canary Studio is structured as a Next.js App Router application with four primary layers:

1. Presentation
   The `app/` routes and `components/` render the authenticated studio shell, project system, asset library, provider manager, and the generation workflow surface.
2. Application services
   `services/domain/` coordinates business use cases such as authentication, workspace provisioning, project lifecycle management, and mock generation orchestration.
3. Platform runtime
   `services/platform/` owns the Provider SDK, plugin registry, event bus, task queue, and execution engine used to route provider-capability requests through a single adapter contract.
4. Persistence
   `services/data/repositories.ts` is the repository seam. It uses PostgreSQL through Drizzle when `DATABASE_URL` is configured and falls back to an in-memory seeded store for local preview mode.

## Execution Flow

1. The authenticated user submits a prompt from the generation studio.
2. `studioService.startGeneration()` creates a `generations` record in `queued` state and appends project chat history.
3. `studioService.runGeneration()` transitions the record through `running` progress states.
4. The generation request is forwarded into `platformRuntime.executionEngine.invoke()`.
5. The execution engine resolves the provider from the Provider SDK and enqueues the provider capability task.
6. On successful mock completion, the studio service persists an `assets` record, updates the related project snapshot, and records project version history.

## Plugin Lifecycle

1. Provider plugins are declared in `providers/`.
2. `platformRuntime` registers them into the plugin registry at startup.
3. Provider metadata is normalized into the `providers` catalog through `ProviderRepository.ensureCatalog()`.
4. The UI only talks to provider metadata and studio APIs, never directly to provider implementations.

## Provider Lifecycle

1. Providers declare capabilities, version, status, background jobs, and summary metadata through the Provider SDK.
2. The provider manager exposes connection status, models, pricing, limits, health, and encrypted API-key storage.
3. Provider requests always flow through the execution engine and plugin registry, which keeps routing capability-based rather than hardcoded per-provider.

## Workflow Lifecycle

1. A workflow belongs to a project and owner.
2. New projects automatically receive a default workflow.
3. Workflows are associated to generations so execution history is traceable across prompts and outputs.
4. Favorite workflows are surfaced in the generation studio as primary execution templates.

## Project Lifecycle

1. A user is provisioned with a default project, workflow, settings record, and initial version snapshot.
2. Projects store prompts, assets, workflows, notes, chat history, versions, and exports.
3. Notes autosave through the project API.
4. Project duplication creates a new workspace with its own workflow and version baseline.
5. Archiving updates project state and logs a lifecycle event into project chat history.
6. Successful generations append assets and create new project snapshots for version history.
