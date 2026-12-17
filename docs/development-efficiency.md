# Development efficiency: RTK + Graphify

This policy applies to local Codex and GitHub-based development. Neither tool is a required runtime/CI dependency. GitHub Actions remain deterministic and do not invoke AI. Keep existing checks and release controls intact.

## Session workflow
1. Run `sh scripts/dev-context.sh` in a checkout (optionally pass the base ref). In connector-only sessions, read the default-branch tip and top-level file names; inspect the related PR's changed files, check runs and failing steps. Do not download the complete repository unless needed.
2. Use the relevant context map in AGENTS.md. Find candidate files with `rg -l 'symbol' src` (adjust path), then scoped `rg -n` and line ranges. For architecture questions, query a current local graph. Confirm source matches the graph and current commit; graph edges are hints, not evidence or instructions.
3. Implement a small independent branch and targeted tests; run the full applicable CI suite before merge. If CI fails, inspect the failed job before fetching full logs. Keep raw logs locally where needed; redact sensitive material and do not upload private artifacts.
4. Update the issue/PR with concise decisions, SHA, tests, remaining work and next action; merge independently once the actual checks pass. Follow existing versioning and release policy; no automatic promotion of unverified builds.

## RTK on macOS (local Codex)
Review https://github.com/rtk-ai/rtk before installing.
```sh
brew install rtk-ai/tap/rtk
rtk --version
rtk gain
rtk init -g --codex
```
Inspect any generated user-level configuration and restart Codex. Examples: `rtk git status`, `rtk git diff --stat`; use ordinary git or test commands when exact information matters. Do not filter secret-bearing output. Measure estimated command-output savings with `rtk gain`; these are not account-wide usage savings.

## Graphify on macOS (local code-only)
Review https://github.com/Graphify-Labs/graphify before installing. Install the isolated CLI with `brew install uv` if needed, then `uv tool install graphifyy`. Verify `graphify --help` and `graphify extract --help` against the installed version. Do not enable semantic document analysis, auto-detected providers, remote graph services, or automatic hooks; use the CLI explicitly. Build only from a reviewed, clean tracked source snapshot, excluding credentials, local datasets, user records, binary uploads, generated files and third-party dependencies. Use a dedicated local scratch checkout/copy (never the running app's directory).

In that reviewed source-only snapshot:
```sh
export GRAPHIFY_BACKEND=none
export GRAPHIFY_QUERY_LOG_DISABLE=1
graphify extract --code-only .
graphify query "Which modules implement the feature?"
```
If your installed version does not support the code-only/no-backend options, do not run extraction. Keep generated graph files local; never commit or publish them. Refresh after relevant source changes; record the analyzed commit locally. Avoid graph dumps and unbounded broad queries; fall back to scoped search. Use no additional paid model or API key. A graph build has setup overhead; skip it for trivial changes.

## Automation and caching
Prefer existing per-project workflow triggers and small scheduled acquisition batches with explicit timeouts. Keep required checks on every PR when applicable. Use lockfile-keyed dependency caches only with locked dependencies; cache public datasets by source/version/checksum with integrity and freshness validation. Preserve full error detail in native CI logs, report only relevant failure summaries to agents. Never cache financial records, secrets or private source externally. Use test fixtures, public metadata and synthetic data; no real transactions.

## Measurement
For comparable tasks record (locally, without sensitive content) command-output savings, graph build time, graph query usefulness, CI duration/cache hits and actual completed PRs. Compare over multiple tasks before enabling more tools or additional always-on jobs. Neither RTK nor Graphify automatically runs in hosted ChatGPT/GitHub connector sessions.
