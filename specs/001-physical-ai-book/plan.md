# Implementation Plan: Physical AI Book

**Branch**: `001-physical-ai-book` | **Date**: 2025-12-07 | **Spec**: [specs/001-physical-ai-book/spec.md](../spec.md)
**Input**: Feature specification from `/specs/001-physical-ai-book/spec.md`

## Summary

Production of the "Physical AI" book using Docusaurus. This plan covers the technical infrastructure setup, content information architecture, and the phased roadmap for drafting, reviewing, and deploying 30 hands-on lessons across 10 chapters.

## Technical Context

**Platform**: Docusaurus v3+ (React-based SSG).
**Language**: Markdown (MDX) for content; JavaScript/React for customization.
**Dependencies**:
- `react`, `react-dom`
- `@docusaurus/core`, `@docusaurus/preset-classic`
- `@docusaurus/theme-search-algolia` (Search)
- `@docusaurus/plugin-google-analytics` (Analytics)
- `rehype-img-size` (Image optimization)
**Hosting**: GitHub Pages via GitHub Actions.
**Versioning**: Git-based semantic versioning (v1.0.0 release tag).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Learning-First**: ✅ Plan prioritizes "Lesson" structure over generic docs.
- **Physical-Digital Bridging**: ✅ "Hardware Guide" and BOM components included.
- **Hands-On Mandatory**: ✅ Lesson template enforces "Step-by-Step" and "Validation".
- **Accessibility**: ✅ Docusaurus provides high accessibility baseline; config enforces `img alt` tags.
- **Safety**: ✅ `<SafetyCheck />` component and callout rules defined.
- **Documentation as Product**: ✅ CI/CD, Search, and Analytics treated as production features.

## Project Structure

### Documentation (this feature)

```text
specs/001-physical-ai-book/
├── plan.md              # This file
├── research.md          # Docusaurus config decisions
├── data-model.md        # File hierarchy & Frontmatter schema
├── quickstart.md        # Setup & Build guide
├── contracts/           # JSON Schemas for metadata
└── tasks.md             # To be created
```

### Source Code (repository root)

See `data-model.md` for the full, detailed file hierarchy.

**Structure Decision**: Standard Docusaurus `docs/` folder structure, subdivided by `chapter-XX/`.

## Content Development Roadmap

### Phase 1: Infrastructure (Days 1-3)
- Initialize Docusaurus project.
- Configure plugins (Search, Analytics, Image Optimization).
- Implement custom components (`<BomTable>`, `<SafetyCheck>`).
- Set up GitHub Actions CI/CD.

### Phase 2: Scaffolding (Days 4-5)
- Create folder structure for all 10 chapters.
- Create placeholder `index.md` and `lesson-X-Y.md` files.
- Verify Sidebar auto-generation.

### Phase 3: Content Drafting (Weeks 2-8)
- **Sprint 1**: Chapters 1-3 (Foundations).
- **Sprint 2**: Chapters 4-6 (Perception).
- **Sprint 3**: Chapters 7-10 (Agency & Ethics).

### Phase 4: Review & Polish (Week 9)
- Technical accuracy review (Code testing).
- Safety review.
- Visual polish (Diagrams, CSS).

### Phase 5: Launch (Week 10)
- Final broken link check.
- Tag v1.0.0.
- Deploy to Production.