## Release orchestration

The workflow evaluates non-draft same-repository feature PRs targeting main with the release-ready label, an owner/member approval bound to the exact head SHA, no outstanding change requests, and successful required PR workflows. It never executes PR code. GitHub branch protection remains authoritative. A missing credential causes a safe no-op.

Activation requires a narrowly scoped RELEASE_BOT_TOKEN secret (prefer an expiring repository-scoped credential with contents and pull request write, actions read). The default GITHUB_TOKEN is deliberately not used for merging because its pushes may not trigger Pages builds. Do not store credentials in files. No credential has been provisioned by this change. Verify Pages deployment and production smoke checks before marking a release published. Production checks and version tagging are separate follow-up increments. No paid service is required.
