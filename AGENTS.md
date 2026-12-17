# BharatSetu — agent context

India's historical global connections, evidence-led living atlas. Follow DEVELOPMENT-MANDATE.md (approved scope and zero-cost constraints). Preserve source attribution, uncertainty, historical geography, rights and existing identity; no paid infrastructure, invented precision or unreviewed release promotion.

## Context map
- `atlas/`, `index.html`, `visual.html`, `assets/`: map, timeline, responsive frontend (English, Kannada, Hindi).
- `data/`, `registry/`, `research/`, `schemas/`: evidence, source records and geographic data.
- `pipelines/`, `scripts/`, `tests/`: deterministic candidate ingestion and validation. Run relevant unit tests, schema validation and syntax/browser tests.
- `.github/workflows/`: existing source audit, candidate pipeline, atlas/browser tests, geography preparation and guarded release orchestration. Keep research candidates separate from verified facts; retain release audit/approval rules. Don't add duplicate acquisition workflows.

## Working rules (all projects)

- GitHub is the source of truth. Start from current default branch, check open PRs/issues and select a distinct workstream branch. Never force-push or overwrite concurrent edits. Use a separate worktree where available.
- Start with `AGENTS.md` and `sh scripts/dev-context.sh`; read only related docs, tests and source. Use `rg -l`, scoped `rg -n`, `git diff --stat`, and line ranges before whole files. Check GitHub job summaries and failed steps before full logs.
- Prefer RTK for supported, non-sensitive terminal reads when installed; use raw output for exact diffs, errors, validation and exit codes. Fall back to ordinary commands if unavailable.
- Prefer a fresh Graphify code-only graph for cross-module discovery when installed, then verify referenced paths against actual source. Never use semantic/remote extraction, external LLM proxies, or upload private data. See [development efficiency](docs/development-efficiency.md).
- Use deterministic scripts and existing GitHub Actions for repeatable validation, acquisition and release checks. Cache public dependencies and fetchable public datasets by lockfile/source version or checksum; never cache credentials, user data or live broker responses. Keep full errors available.
- Run targeted tests first, then required CI on the exact PR head/integration candidate; inspect conflicts and new changes before merging. Do not merge failed, missing or stale checks, or claim a release before verifying it. Small independent PRs; publish incremental releases through the project's existing release contract.
- Put current work, decisions, acceptance criteria, test status and blockers in the relevant GitHub issue/PR; use existing project documentation for durable decisions. Do not duplicate changing status in multiple files. Report actual SHAs, PRs, checks and blockers.
