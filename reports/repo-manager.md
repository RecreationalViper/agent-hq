# Repo Manager

_2026-12-11 09:12 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Web Developer

**What broke:** The generated webdev guide failed automated content checks because it contained mentions of Canva.

**Fix:** Adjust the generation prompt to explicitly disallow mentioning Canva, enhance the rewrite filter to sanitize disallowed terms, or update the check rules if Canva is permissible.

_category `code-bug` · confidence `high` · you: Review the guide validation rules regarding mentions of Canva and decide whether to relax the check or instruct the builder to filter Canva topics._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/48739543808)

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in for Account 1 failed with invalid_grant because the OAuth refresh token is invalid, expired, or revoked.

**Fix:** The owner must re-authenticate Account 1 in the Google OAuth Playground to generate a new refresh token and update the corresponding repository secret. If the app is in testing mode, set it to production in the Google Cloud Console to prevent tokens from expiring after 7 days.

_category `missing-secret` · confidence `high` · you: Generate a new Google OAuth refresh token for Account 1 and update the repository secret._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/48708568280)

## Hiring

- **Missing Secret Specialist** — [#58](https://github.com/RecreationalViper/agent-hq/pull/58) · `missing-secret` has failed 3 times with no owner. Issue #55.

_The hire is a pull request because `manager/` is protected. Mark it ready, read the charter, then merge._

## Waiting on you

- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#51** Worker reads brief comments and excerpts oversized files — no "manager:merge" label

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

