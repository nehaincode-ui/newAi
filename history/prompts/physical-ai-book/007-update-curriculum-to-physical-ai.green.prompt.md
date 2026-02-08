---
id: 007
title: Update Curriculum to Physical AI Humanoid Robotics
stage: green
date: 2025-12-07
surface: agent
model: gemini-2.0-flash-exp
feature: physical-ai-book
branch: 001-physical-ai-book
user: User
command: /sp.implement nice but i want this content in my book...
labels: ["content","curriculum","vla","humanoid","isaac-sim"]
links:
  spec: specs/001-physical-ai-book/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - physical-ai-book/docs/intro/overview.md
 - physical-ai-book/docs/hardware/guide.md
 - physical-ai-book/docs/module-01-intro/*.md
 - physical-ai-book/docs/module-02-ros2/*.md
 - physical-ai-book/docs/module-03-simulation/*.md
 - physical-ai-book/docs/module-04-isaac/*.md
 - physical-ai-book/docs/module-05-humanoid-dev/*.md
 - physical-ai-book/docs/module-06-vla/*.md
 - physical-ai-book/docs/capstone/project.md
tests:
 - npm run build
---

## Prompt

nice but i want this content in my book Physical AI & Humanoid Robotics... [Full text regarding modules, weeks, and hardware] ... now make adjustments where you think this should be added...

## Response snapshot

Completely replaced the previous content with the new "Physical AI & Humanoid Robotics" curriculum.
- Implemented file structure mirroring the requested weekly breakdown (Weeks 1-13).
- Enriched content with 2025 breakthroughs found via search:
    - VLA models: VLA-0, SmolVLA, Helix.
    - Isaac Sim: GR00T, Isaac Lab 2.2, MimicGen.
    - Hardware: Jetson Thor, Unitree G1Pilot.
- Created dedicated Hardware Guide and Capstone sections.
- Verified build success.

## Outcome

- ✅ Impact: Book content now reflects the cutting-edge Humanoid Robotics curriculum.
- 🧪 Tests: Build passed.
- 📁 Files: New docs structure created, old files removed.
- 🔁 Next prompts: None immediately.
- 🧠 Reflection: The transition required a full wipe of the previous content, which was the correct move given the user's "this IS the content" instruction. Integrating search results added significant value (GR00T, VLA-0) that wasn't in the original prompt.

## Evaluation notes (flywheel)

- Failure modes observed: None during this phase.
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): default
- Next experiment (smallest change to try): none
