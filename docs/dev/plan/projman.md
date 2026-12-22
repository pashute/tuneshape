# Project management

## Issues and approvals

GitHub issues are the source of work and acceptance criteria. Refer to an issue
by both its number and headline, for example `#12 — Settings panel`, and refer
to a comment/task by its number and headline too, for example `#12 — Settings
panel, comment 3 — MIDI permissions`. Do not refer to numbers alone.

Only a human developer may authorize creating a new issue, closing an existing
issue, or changing the major or minor version. Obtain explicit developer
consent for each such action; an agent must not infer it from a request to
implement work. Do not use automatic issue-closing keywords in pull requests
unless closing has been explicitly approved.

Use checklists in the issue or comments for tasks and tick an item only after
the work is complete and verified. Follow-up comments may refer to tasks in
the main issue or earlier comments; give each new comment/task its own next
number and a descriptive headline. Record decisions, verification, blockers and
links to the relevant branch, pull request or commit in the issue.

## Branching and delivery

Use Gitflow with `develop` as the integration branch:

1. Start a feature or fix branch from the current `develop`, named for its
   issue and headline, such as `feature/12-settings-panel` or
   `fix/12-settings-panel-midi`.
2. Keep changes scoped to the issue and its agreed tasks. Commit and push the
   branch; open a pull request into `develop`, reference the issue by number
   and headline, and describe completed tasks and checks.
3. Review and verify before merging into `develop`. Prepare a release from
   `develop`; merge the approved release into `main` and synchronize any
   release changes back to `develop`.

Direct changes to `main` are an exception requiring explicit developer
instruction. Do not create or close issues or change major/minor versions as
an incidental effect of a branch, pull request or release.

## Version identifiers

Use the project identifier `major.minor.issue.comment`, for example
`1.0.12.3` for issue `#12 — Settings panel`, comment `3 — MIDI permissions`.
The issue number is the patch number and the comment/task sequence is its
patch subnumber. Use subnumber `0` for work specified in the main issue before
numbered follow-up comments. Allocate each follow-up the next unused integer
within that issue, including follow-ups to earlier tasks; write that integer
and its headline in the comment. This is a project sequence, not GitHub's
global comment ID. Never reuse a number.

The four-part identifier is not SemVer. Where a package requires SemVer, use
`major.minor.issue+comment.N` as its corresponding version label; build
metadata does not establish release precedence. Issue/comment numbers
identify the work, not necessarily chronological release order, especially
when returning to an older issue. Only a human developer decides major and
minor changes; issue and task numbers do not authorize a release or closure.
