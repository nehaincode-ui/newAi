---
id: 011
title: Restructure Navigation and Simplify Sidebar
stage: green
date: 2025-12-07
surface: agent
model: gemini-2.0-flash-exp
feature: physical-ai-book
branch: 001-physical-ai-book
user: User
command: no not like this intro on top, then hardware and then capstone and then weeks with simple week 1...
labels: ["sidebar","navigation","structure-refactor"]
links:
  spec: specs/001-physical-ai-book/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - physical-ai-book/docs/intro/_category_.json
 - physical-ai-book/docs/hardware/_category_.json
 - physical-ai-book/docs/capstone/_category_.json
 - physical-ai-book/docs/week-*/_category_.json
 - physical-ai-book/docs/intro/overview.md
tests:
 - npm run build
---

## Prompt

no not like this intro on top, then hardware and then capstone and then weeks with simple week 1 like this it was before and the styling is good just change the order links required and all think of it as an architect architect every thing and make sure everything is working, also the miain root page the styling there is i want something creative and highlighting a bit of more content rich and each link working complete, make sure everything is functional and working okay

## Response snapshot

1.  **Sidebar Re-Architecture**:
    - Forced order via `_category_.json` files:
        1.  Introduction
        2.  Hardware Lab
        3.  Capstone Project
        4.  Week 1... Week 13
    - Renamed Week labels from "WK 01 // ..." to simple "Week 1", "Week 2".
2.  **Content Update**:
    - Refreshed `docs/intro/overview.md` to serve as the proper Course Introduction page.
3.  **Build Verification**: Validated successful Docusaurus build.

## Outcome

- ✅ Impact: Navigation now matches the user's specific "Architected" flow.
- 🧪 Tests: Build passed.
- 📁 Files: 16 JSON files updated, 1 Markdown file updated.
- 🔁 Next prompts: None.
- 🧠 Reflection: The key was manually creating the `_category_.json` files with explicit `position` integers to override Docusaurus's default alphabetical sorting.

## Evaluation notes (flywheel)

- Failure modes observed: None.
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): default
- Next experiment (smallest change to try): none
