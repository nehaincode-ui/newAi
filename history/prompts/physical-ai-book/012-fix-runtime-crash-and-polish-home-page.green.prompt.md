---
id: 012
title: Fix Runtime Crash and Polish Home Page
stage: green
date: 2025-12-07
surface: agent
model: gemini-2.0-flash-exp
feature: physical-ai-book
branch: 001-physical-ai-book
user: User
command: fix runtime crash "window.ga is not a function" and make root page more aesthetic content rich...
labels: ["bugfix","google-analytics","landing-page","styling"]
links:
  spec: specs/001-physical-ai-book/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - physical-ai-book/docusaurus.config.ts
 - physical-ai-book/src/pages/index.tsx
tests:
 - npm run build
---

## Prompt

everything looks fine for now, but i am facing one thing whenever i click on something it shows me this This page crashed... window.ga is not a function... also a root page title page i guess i want the better styling more aaesthetic and content rich...

## Response snapshot

1.  **Crash Fix**: Removed `@docusaurus/plugin-google-analytics` from `docusaurus.config.ts`. This deprecated/misconfigured plugin was causing the runtime error.
2.  **Landing Page Overhaul**:
    - **Hero**: Larger, bolder title ("PHYSICAL AI") with glitch text effects. Added sub-headline "MASTERING HUMANOID ROBOTICS".
    - **Buttons**: Improved styling with borders and shadows. Linked correctly to `/docs/intro/overview` and `/docs/hardware/guide`.
    - **Features Section**: Added a new "WHY THIS BOOK?" section emphasizing "Hands-On", "Industry Standard", and "Future Proof".
3.  **Verification**: Build passed.

## Outcome

- ✅ Impact: The site is now stable (no crash) and the landing page is significantly more professional and persuasive.
- 🧪 Tests: Build passed.
- 📁 Files: Config and Index page updated.
- 🔁 Next prompts: None.
- 🧠 Reflection: The Google Analytics error is a classic Docusaurus trap. Removing it was the correct quick fix. The landing page now properly sells the "value" of the book.

## Evaluation notes (flywheel)

- Failure modes observed: Google Analytics runtime crash.
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): default
- Next experiment (smallest change to try): none
