# Data Model & File Architecture: Physical AI Book

## File Hierarchy

The project follows a strict Docusaurus structure optimized for the 10-chapter curriculum.

```text
physical-ai-book/
├── .github/
│   └── workflows/
│       ├── test-deploy.yml    # CI/CD pipeline
│       └── check-links.yml    # Broken link checker
├── docs/                      # Content Source
│   ├── intro/
│   │   ├── overview.md
│   │   └── prerequisites.md
│   ├── chapter-01-the-bridge/
│   │   ├── _category_.json    # Sidebar metadata
│   │   ├── lesson-01-hello-physical-world.md
│   │   ├── lesson-02-feedback-loop.md
│   │   └── lesson-03-latency-trap.md
│   ├── chapter-02-sensing/
│   │   └── ...
│   ├── ...
│   ├── chapter-10-ethical-assembler/
│   │   └── ...
│   ├── glossary/
│   │   └── glossary.md
│   └── appendix/
│       ├── hardware-guide.md
│       └── troubleshooting.md
├── src/
│   ├── components/            # Custom React Components
│   │   └── BomTable.js        # Bill of Materials display
│   ├── css/
│   │   └── custom.css         # Theme overrides
│   └── pages/
│       └── index.js           # Landing page
├── static/
│   └── img/
│       ├── chapter-01/
│       │   └── wiring-diagram-01.png
│       └── logo.png
├── docusaurus.config.js       # Main config
├── sidebars.js                # Navigation structure
└── package.json
```

## Lesson Frontmatter Schema (Contract)

Every lesson Markdown file must adhere to this Frontmatter schema.

```yaml
---
id: lesson-X-Y-slug
title: "Lesson X.Y: Title"
sidebar_label: "X.Y Title"
description: "One sentence summary for SEO."
tags: [hardware, python, difficulty-level]
hide_table_of_contents: false
---
```

## Component Contracts (Props)

### `<BomTable />`

Used to display Bill of Materials consistently.

| Prop | Type | Required | Description |
|---|---|---|---|
| `items` | `Array<{ name: string, sku: string, url: string, price: string }>` | Yes | List of parts |
| `totalCost` | `string` | No | Estimated total |

### `<SafetyCheck />`

Mandatory callout for risky steps.

| Prop | Type | Required | Description |
|---|---|---|---|
| `level` | `string` | Yes | 'low' (3.3V), 'medium' (heat/moving), 'high' (mains - BANNED) |
| `message` | `string` | Yes | Specific risk warning |
