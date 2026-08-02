# Contributing

Thank you for improving Knowledge Notebook. Please keep contributions small, reviewable, cross-platform, and recoverable.

## Before opening a change

1. Search existing issues and describe the user problem before proposing a new dependency.
2. Never commit a real Vault, Knowledge Sync `data.json`, invitation, server configuration, API credential, downloaded dictionary, private note, or test-device state.
3. Preserve the rule that explanatory material lives in the standalone HTML manual, not in the release Base Vault.
4. Keep English filenames and complete Chinese aliases for learning notes and templates.
5. Do not replace Markdown-owned learning content or FSRS comments with a second opaque state store.

## Verify locally

```text
cd .knowledge-notebook-src
npm ci
npm run build
npm test
npm run verify
```

For UI changes, also run the Playwright tests and inspect desktop and narrow mobile layouts. A platform may be marked verified only after the named environment actually ran the workflow.

## Pull requests

Explain the problem, behavior change, affected platforms, validation performed, recovery path, and any documentation update. Changes to a bundled third-party component must update its pinned version, source link, license copy, both desktop/mobile bundles where applicable, and the HTML manual.
