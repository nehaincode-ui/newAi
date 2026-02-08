# Research & Technical Decisions: Physical AI Book

**Feature**: Physical AI Book Production
**Status**: Phase 0 Complete

## Docusaurus Configuration Decisions

### 1. Search Strategy
**Decision**: Algolia DocSearch (via `@docusaurus/theme-search-algolia`)
**Rationale**: Industry standard for Docusaurus. Offers superior relevance and speed compared to local search plugins.
**Alternatives**: `docusaurus-lunr-search` (Client-side only, poor performance on large docs).
**Config Requirements**:
- `appId`, `apiKey`, `indexName` required in `docusaurus.config.js`.
- Contextual search enabled.

### 2. Analytics
**Decision**: Google Analytics 4 (GA4) via `@docusaurus/plugin-google-analytics`
**Rationale**: Free, ubiquitous, easy integration.
**Config**: `trackingID` required.

### 3. Image Optimization
**Decision**: `rehype-img-size` + automated CI scripts for WebP conversion.
**Rationale**: Docusaurus doesn't have a built-in image optimizer that handles conversion to WebP out of the box in the build process without plugins like `ideal-image`.
**Alternative**: `@docusaurus/plugin-ideal-image`.
**Selection**: Use `@docusaurus/plugin-ideal-image` for automatic responsive images and WebP generation.

### 4. Interactive Components
**Decision**:
- **Tabs**: Built-in `<Tabs>` and `<TabItem>` for switching Language (Python vs CircuitPython).
- **Admonitions**: Built-in `:::note`, `:::warning`, `:::tip` (Extended with `:::caution` for hardware safety).
- **Diagrams**: Mermaid.js via `@docusaurus/theme-mermaid`.

### 5. Deployment Strategy
**Decision**: GitHub Pages via GitHub Actions.
**Rationale**: Free hosting, integrated with version control, simple `deployment_branch` workflow.
**Workflow**:
1. Checkout code.
2. Install dependencies (`npm ci`).
3. Build (`npm run build`).
4. Deploy to `gh-pages` branch.

### 6. i18n
**Decision**: Enable i18n support in config but single locale (`en`) for v1.0.
**Rationale**: Prepares codebase for future translations without overhead now.

## Asset Management
**Decision**: `static/img/chapter-XX/` structure.
**Rationale**: Keeps assets close to content context while strictly organized.
