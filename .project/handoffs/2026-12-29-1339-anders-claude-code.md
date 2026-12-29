---
date: 2026-12-29T13:39
agent: claude-code
person: Anders Kruse
branch: main
session: session_01NAb7QMvoTThBCkpTDqoLUH
task:
status: in-progress
---

## Goal
- Rename stafet to Take This (`takethis`), a more fun name

## Done
- Renamed the command, skill, AGENTS.md section, web app, package, tests and README; settings folder is now ~/.takethis (decision 0018)
- Setup also replaces stafet's skill, AGENTS.md section and git hook in other repos
- First start copies the settings from ~/.stafet
- Committed and pushed to main at the user's request. Renaming the GitHub repo was refused by this session's GitHub access

## Verified
- 14 tests pass, including new ones for replacing stafet and copying its settings
- Not tested: the web app in a browser under the new name, and the update of a real repo
- Typecheck and web build were run on a copy in a Linux container, not on the Mac

## Assumptions
- [ ] "Take This" in titles and `takethis` everywhere else. If wrong: change the web app, README and AGENTS.md titles.

## Next
- On the Mac: npm run build, npm link, then start `takethis`
- Rename the GitHub repo to takethis in its settings, then use the new address in the README
- Commit the team principles, which another session is adding to the skill
- Press Update takethis in the other repos

## Open questions
- Rename the local folder too? Open sessions and the ~/Code/varvar link point to it

## Gotchas
- The old `stafet` command stops working, because bin/stafet.js is gone
- This clone's installed git hook is still stafet's until `handoff.sh install` runs; it keeps working
