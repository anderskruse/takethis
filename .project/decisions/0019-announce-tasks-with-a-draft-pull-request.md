---
status: accepted
date: 2026-12-29
author: claude-code
---

# Announce tasks with a draft pull request

## Context
Handoffs show what was done, but not what teammates are doing right now, so two people can start the same task. The user first suggested pushing a new task to main with its DevOps id, then opening a pull request right away. Main is often protected, and announcements there add commits and can start pipelines.

## Decision
In a repo shared with others, an agent checks open pull requests, opens a draft with only its handoff (goal, plan and task id), checks again, and waits for the user's OK on the plan before it codes. If two drafts are opened for the same task, the lowest number continues. The skill also asks for one small branch per task, one owner per change, and shared rules for repeated mistakes. It also asks agents to use their own folder when several work at once, test their own work, and mark a pull request as low or high risk. These are instructions in the skill, not checks in the hook. The web app gets one Team tab with the newest handoff of each unmerged branch.

## Consequences
The pull request list shows who is on what, with no new file format or service. It needs `gh` or the Azure CLI signed in; without them the agent falls back to pushed branches. Nothing enforces the steps. A dropped task looks taken until its pull request is closed. The web app reads branches, not pull requests, so it works with any git host but is only as fresh as the last `git fetch`.
