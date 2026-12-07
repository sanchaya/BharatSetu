## Release orchestration

Phase one is a read-only eligibility audit. It uses the default GitHub token with read permissions, evaluates non-draft same-repository feature PRs targeting main, requires the release-ready label, owner/member approval on the exact head SHA, no outstanding change requests, and successful required PR workflows. It logs eligible PRs but never merges or executes PR code. No additional credential is required.

The workflow runs on CI completion, hourly, or manual dispatch once on the default branch. Automatic merge, production smoke tests and version tagging are deferred until the eligibility rules and deployment lifecycle are validated. GitHub branch protection remains authoritative.
