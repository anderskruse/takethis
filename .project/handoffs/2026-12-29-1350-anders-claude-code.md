---
date: 2026-12-29T14:06
agent: claude-code
person: Anders Kruse
branch: main
session: 01NAb7QPMPLuGbEFYQ9Tokup
task:
status: done
---

## Goal
- Teach agents how a team of about six works in one repo, based on research the user asked for, without making the repo complicated, and show it in the web app
- Write the name in lowercase and drop the tagline

## Done
- New "Working as a team" section in the skill: check open pull requests, announce the task with a draft, check again, wait for the OK on the plan; small branches, a folder per agent, testing own work, risk in the pull request, one owner per change, shared rules for repeated mistakes
- Team tab in the web app and a badge on the overview: the newest handoff of each unmerged branch from the last 30 days, local or fetched (readTeam in src/repos.ts)
- The name is takethis, one lowercase word, in the web app, README and AGENTS.md, without the tagline (decision 0018 updated)
- Matching line in the AGENTS.md section (AGENTS.md and src/repos.ts), README section and decision 0019

## Verified
- npm test passes (15 tests); typecheck and web build pass in a separate clone with the same change
- Overview and Team tab looked at in headless Chrome with a demo repo and two teammates' branches, wide and narrow
- In a throwaway repo: setup, a commit with only the handoff on a task branch, finding it from a second clone with the plain git commands, and the hook stopping code without an updated handoff
- gh and az commands checked against their documentation only. No real draft pull request opened, and no agent has followed the section in a real session

## Assumptions
- [ ] "DevOps id" means an Azure DevOps work item number. If wrong: change the AB# and --work-items examples.

## Next
- Try "start on <id>" with two people in a real shared repo
- Press Update takethis in the other repos to give them the new section

## Open questions
- None

## Gotchas
- The web app must be rebuilt and restarted to show the Team tab: npm run build, then takethis
- npm run typecheck needs the TypeScript package for the platform it runs on; a Linux shell on the Mac folder cannot run it
