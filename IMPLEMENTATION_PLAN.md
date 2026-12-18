# CodeNova AI Implementation Plan

## Repository audit and baseline

- Branch: `main`, tracking `origin/main`; worktree was clean before this plan was added.
- Current app: React 19, TypeScript 6, Vite 8, Tailwind CSS, Framer Motion, Lucide. The repository contains only a frontend; there is no FastAPI service, database adapter, API client, or backend configuration.
- State is initialized with fictional student, skill, project, portfolio, GitHub, interview, and knowledge-gap records. User and skill state persist in browser localStorage; most other state is in memory.
- Authentication is simulated: email accepts any password, and Google uses a local account picker. GitHub pushes, interview evaluation, competency evidence, and some assessment outcomes are generated locally rather than backed by external services or meaningful submitted evidence.
- `CodeExecutionService` and `TestRunnerService` evaluate learner-controlled strings with `new Function` in the browser. This is not an isolated execution environment and must not be represented as one.
- Recommendations are local weighted rules; career and technology relevance are fixed values. The AI mentor and understanding engine require review for placeholder behavior.
- No `AGENTS.md`, backend, `.env.example`, or automated test runner was found in the repository listing. One manually invoked verification file exists at `src/tests/runVerificationTests.ts`.
- Baseline `npm run build`: TypeScript project build proceeds to Vite, which fails while loading `vite.config.ts` with `spawn EPERM` in the current Windows sandbox.
- Baseline `npm run lint`: exits successfully with numerous warnings, including unused parameters/imports, empty catch blocks, and state updates in effects.

## Phases

### Phase 0 — Trust and safety foundation
- Clearly label existing local-only demonstration behavior and remove unsupported claims of real authentication, GitHub writes, AI evaluation, or sandboxed execution.
- Establish frontend API client and backend service structure; keep missing credentials/services visibly unavailable.
- Add documented environment configuration and safe CORS/authentication boundaries in the backend.

### Phase 1 — Backend and identity
- Add FastAPI application, health endpoint, Pydantic settings, structured errors/logging, and async MongoDB persistence.
- Implement password hashing, access/refresh token handling, registration/login, ownership checks, and privacy/data deletion routes.
- Replace simulated frontend authentication with the API and a truthful unavailable state when unconfigured.

### Phase 2 — Learning and evidence
- Persist diagnostic answers, derive skill levels from actual responses, and implement explainable recommendations from learner profile and goal.
- Connect real instructor-led learning resources with URL validation and source metadata.
- Persist practice submissions; send execution to a configured isolated external runner only. No in-process evaluation of untrusted code.

### Phase 3 — Understanding and remediation
- Generate project-specific explanation, debugging, modification, and reimplementation assessments from actual project files.
- Store answers and evidence, calculate rubric scores only from submitted work, identify knowledge gaps, and reassess after remediation.

### Phase 4 — Projects, GitHub, and career
- Persist project milestones and verified portfolio evidence.
- Implement GitHub OAuth/repository permissions and real writes only when configured and approved by the user.
- Generate interview assessments from actual project context and answers; remove fabricated readiness scores and achievements.

### Phase 5 — Quality, research, and deployment readiness
- Add unit/API/UI/end-to-end coverage, accessibility and security review, research consent/export, deployment configuration, and accurate operational documentation.
- Run the available build, lint, tests, and integration checks and record actual outcomes.

## Immediate implementation order

1. Fix the misleading authentication entry flow so it cannot grant access by accepting arbitrary credentials; preserve a clearly labeled local demo path for UI exploration. **Done:** email submission now reports authentication unavailable, Google sign-in is disabled until configured, and the local sample path is labeled as a demo.
2. Replace false GitHub and code execution success claims with unavailable/configuration-required behavior until real OAuth and isolated runner endpoints exist.
3. Introduce FastAPI/MongoDB foundation and wire frontend identity and persistence.
4. Replace hardcoded assessment outcomes and default student achievements with evidence derived from real interaction.

## Status

- Audit and baseline: complete.
- Implementation: in progress; authentication entry now distinguishes unavailable real sign-in from local demo access. This repository does not yet have credentials or backend infrastructure required for genuine authentication, MongoDB, GitHub, LLM, or isolated code execution. Further work should report these integrations as unavailable until configured.
- Post-change checks: `npx tsc -b` passes; `npm run lint` exits successfully with existing warnings; Vite build remains blocked by the baseline Windows `spawn EPERM` config-load failure.
- No deployment, push, or merge performed.

### Incremental checklist — instructor-led learning journey

- [x] Audit existing repository, identify seeded/mock functionality and current stack.
- [x] Run baseline build and lint; record current Windows Vite `spawn EPERM` limitation.
- [x] Add a small catalog of named, free instructor-led Python courses with publisher/source links and clear recommendation rationale.
- [x] Add a learning workspace with lesson objectives, external source links, bookmarks, notes and completion tracking.
- [x] Add a post-learning quiz that records answer-derived results and explanations; explicitly distinguish practice scores from verified competency.
- [ ] Persist learning records through authenticated backend APIs (backend/authentication not present).
- [ ] Verify resource URLs/free access periodically and administer catalog updates (no service/admin infrastructure present).
- [ ] Replace remaining fabricated skills, assessment, project, interview and integration data; complete isolated execution and genuine backend journeys.

Resource verification performed 2026-12-18: freeCodeCamp's published course pages identify Dr. Charles Severance and Bobby Stearman respectively and describe the courses as free. Catalog links point to those publisher pages; the app opens original resource pages rather than embedding or redistributing video. Browser-local notes and progress are device-local and are not presented as account-synced.

Post-change checks: pending.
