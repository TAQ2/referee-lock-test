# referee-lock-test

Throwaway test, will be deleted. A tiny Bun + Turborepo monorepo used to try
to get around a GitHub ruleset, CODEOWNERS and required checks.

- `packages/referee`: Biome config, one Grit plugin (bans `console.log`) and
  the `check` script that lints and tests the apps.
- `apps/pipeline`: one function and one test.
- `.github/workflows/check.yml`: runs `turbo run check`, ends in one
  aggregate job named `check`.
- `.github/workflows/agent-approval-check.yml`: human approval for
  agent-authored commits.
