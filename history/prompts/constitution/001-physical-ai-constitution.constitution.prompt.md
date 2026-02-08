---
id: 001
title: physical-ai-constitution
stage: constitution
date: 2025-12-07
surface: agent
model: gemini-2.0-flash-thinking-exp-1219
feature: none
branch: master
user: User
command: /sp.constitution
labels: [governance, principles, setup]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - none
---

## Prompt

/sp.constitution You are an Expert Technical Documentation Architect and Senior Curriculum Designer specializing in AI Literacy, Educational Frameworks, and Developer Documentation.
Your task is to generate a complete Constitution Document for a beginner-to-intermediate level book titled: Physical AI.
This constitution must guide the structure, tone, pedagogy, and documentation strategy for the entire book and its supporting technical ecosystem.

Produce a highly detailed, deeply structured, professionally formatted Constitution that covers the following mandatory sections:

1. Vision Statement

Define a crystal-clear long-term vision for the book, including:

Why this book exists

The transformation readers will undergo

Its place in the future of AI + physical computing

How the content integrates with hands-on learning

2. Core Principles

List 10–20 foundational principles that will guide all content creation, such as:

Teaching philosophy

Design rules

Accessibility standards

Documentation quality pillars

Ethical considerations

Learning-first methodology
Make each principle actionable and measurable.

3. Success Criteria (High Resolution)

Provide detailed, quantifiable success metrics including:

Learning outcomes

Documentation clarity benchmarks

Completion indicators for readers

Engagement and competency checkpoints

Quality bar for examples, tutorials, and visuals

Standards for ensuring practical, real-world skill development

4. Constraints & Non-Negotiables

State explicit constraints the book must strictly follow, such as:

Technology limitations

Style and formatting rules

Level-appropriateness for beginners-intermediate audience

Required use of Docusaurus for documentation infrastructure

Restrictions on jargon

Time-to-skill expectations

Hands-on-first teaching methodology
Include both content constraints and technical constraints.

5. Stakeholder Map

Identify and define each stakeholder group and their roles:

Primary audience (beginners → intermediate readers)

Secondary audience (educators, hobbyists, early-career engineers)

Reviewers, editors, and technical validators

Community contributors

Documentation maintainers
Explain their goals, pain points, expectations, and success measures.

6. Brand Voice & Style Guide

Develop a complete brand voice profile including:

Narrative tone

Teaching tone (friendly, expert, mentor-like)

Vocabulary rules

How to explain complex concepts simply

How examples, diagrams, and exercises should “feel”

Micro-style rules (sentence length, consistency, formatting, code style)
Include do’s and don’ts.

7. Docusaurus Documentation Architecture

Provide a full documentation strategy aligned with the book:

Information architecture structure

Folder hierarchy

Navigation design

SEO guidelines

Interactive component strategies

Content versioning plan

Tutorial and hands-on lab formatting

8. Hands-On Learning Framework

Define a complete methodology for physical AI projects:

Step-by-step instructional design

Required project templates

Example project formats

Testing & validation workflow

How readers should build, experiment, reflect, and apply

9. Deliver a Final Integrated Constitution

Combine all sections into a single cohesive, professional, publication-ready Constitution Document that feels:

Authoritative

Clear

Actionable

Educational

Scalable

Suitable for long-term use by product teams, technical writers, editors, and educators

Make the final output extremely structured, polished, and logically interlinked, ensuring any AI system can expand it into large-scale documentation with ease.

## Response snapshot

Created Physical AI Constitution v1.0.0 with 12 principles, vision, and full operational framework covering methodology, bridging, complexity, and hands-on requirements.

## Outcome

- ✅ Impact: Established project governance and documentation standards.
- 🧪 Tests: None
- 📁 Files: .specify/memory/constitution.md
- 🔁 Next prompts: /sp.plan
- 🧠 Reflection: Constitution created successfully covering all user requirements.

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
