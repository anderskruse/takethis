---
status: accepted
date: 2026-12-29
author: claude-code
---

# The product is called takethis

## Context
The user wanted a more fun name that also says what the tool does: "take this" is what one agent says to the next when handing over work. `takethis` is free on npm and PyPI, and the GitHub projects found with the name are tiny and unrelated. Homebrew, domains and trademarks were not checked.

## Decision
The name is takethis, one lowercase word, everywhere: titles, prose, command, skill (`.claude/skills/takethis/`), `## takethis` section in `AGENTS.md`, package and settings folder (`~/.takethis`, `TAKETHIS_HOME`). There is no tagline; the user dropped "Where were we?" the same day. This replaces 0017.

## Consequences
Setup replaces the skill, section and hook of the earlier names varvar, baton and stafet. On first start, settings are copied from `~/.stafet`. Older notes keep the old names. The GitHub repo and the local folder are still called stafet until the user renames them. The README's clone address uses the old name, which GitHub forwards after a rename.
