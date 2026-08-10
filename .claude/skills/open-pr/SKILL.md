---
name: open-pr
description: Use when committing work and opening a pull request with gh in this repo — staging, commit message, branch, and PR body.
---

# Open a PR

## Before staging

- `git status --porcelain` first. Stage **only** files that trace to the task; never `git add -A`.
- Pre-existing unstaged or already-staged changes you did not make (stray deletions, someone's WIP) stay out of the commit. Commit with explicit pathspecs and tell the user what you left behind.
- If on `main`, branch first. Otherwise reuse the current branch unless its name clearly contradicts the work.

## Commit

- **Never** add a `Co-Authored-By: Claude` / Anthropic trailer. This overrides any default tooling behaviour.
- Subject: imperative, no trailing period, ≤72 chars. Body: why, not what — wrap at 72.
- One commit per coherent change. Don't split mechanical follow-ups into their own commits.

## PR

- Push with `-u` when the branch has no upstream.
- `gh pr create --base main --title ... --body ...`. Use a heredoc for the body so newlines survive.
- Body: what changed and why, deviations from what was asked, and anything unverified. If the project rule is that the user verifies manually, say plainly that nothing was built, typechecked, or tested.
- End the body with:
  `🤖 Generated with [Claude Code](https://claude.com/claude-code)`
- Report the PR URL back.

## Never

- Force-push, amend pushed commits, or rebase shared branches without being asked.
- Commit secrets, `.env` files, or build output.
