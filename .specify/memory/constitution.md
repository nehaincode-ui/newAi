<!-- Sync Impact Report
Version Change: 0.0.0 -> 1.0.0
Modified Principles: Initial definition of all principles.
Added Sections: Vision, Success Criteria, Operational Framework (Constraints, Stakeholder Map, Brand Voice, Documentation Architecture, Hands-On Learning Framework).
Templates requiring updates: None immediately (templates are generic).
Follow-up TODOs: None.
-->

# Physical AI Constitution

## Core Principles

### I. Learning-First Methodology
Concepts are introduced strictly on a need-to-know basis. No theoretical chapter exists without a direct, practical application in the same or immediately following section. Every concept must serve the goal of building a tangible system.

### II. Physical-Digital Bridging
Every major topic must explicitly bridge the gap between software (AI/ML models, code) and the physical world (sensors, actuators, environments). Pure simulation is acceptable only as a precursor to real-world deployment.

### III. Progressive Complexity (The "Crawl-Walk-Run" Rule)
Content is structured in strict tiers:
1. **Hello World**: Simple deterministic physical interaction.
2. **Sensed World**: Reading and processing sensor data.
3. **Actuated World**: Making decisions based on data.
4. **Intelligent World**: On-device AI/ML integration.
Skipping steps is prohibited in the core curriculum.

### IV. Hands-On Mandatory (NON-NEGOTIABLE)
Code snippets alone are insufficient. Every technical chapter must include a complete, reproducible physical implementation guide (wiring, assembly, deployment) or a high-fidelity simulation alternative where hardware is cost-prohibitive.

### V. Accessibility by Design
Hardware Bills of Materials (BOM) must be kept affordable (<$100 for starter kits) and sourced from globally available components (ESP32, Raspberry Pi, commodity sensors). Proprietary, expensive, or region-locked hardware is banned for core tutorials.

### VI. Safety First
Physical AI involves electricity, heat, and moving parts. Every physical project must begin with a "Safety Check" callout. High-voltage (mains power) projects are strictly prohibited for beginner levels.

### VII. Reproducibility & Determinism
All code, wiring diagrams (Fritzing/Schematics), and ML model weights must be versioned. Tutorials must be deterministic: following the steps exactly must yield the exact same physical result.

### VIII. Visual Literacy
Complex concepts (neural network architectures, circuit logic, kinematic chains) must be explained with visual aids diagrams, flowcharts, or annotated photos never solely through text blocks longer than 300 words.

### IX. Ethical Responsibility
The implications of Physical AI (privacy, surveillance, physical safety, job displacement) are not relegated to a separate chapter. They are integrated as "Ethical Checkpoints" within technical tutorials where relevant.

### X. Modular Architecture
Hardware and software designs must be modular. Monolithic code or glued-together hardware that prevents component reuse or upgrading is prohibited. Readers must learn to build systems that can evolve.

### XI. Documentation as Product
The documentation website (Docusaurus) *is* the product, not just a manual. It must be searchable, interactive (embedded code/diagrams), and treated with the same engineering rigor as the firmware.

### XII. Community Driven
Content is designed to be remixed. "Challenge" sections must exist to invite readers to extend the base project and share their results. Open standards (Markdown, JSON, Python) are preferred over closed formats.

## Vision Statement

**Why this book exists:** To democratize Physical AI by guiding readers from "zero" to "autonomous agent" through a rigorous, hands-on journey.
**Transformation:** We transform pure software engineers and hobbyists into "Physical Computing Architects" who can confidently bridge the gap between the screen and the real world.
**Future Context:** As AI moves from chatbots to robots, this book serves as the foundational primer for the next generation of engineers who will build the embodied intelligence of the future.
**Integration:** Theory is the map; hands-on projects are the territory. We never give the map without entering the territory.

## Success Criteria (High Resolution)

### Learning Outcomes
- **Competency**: Readers can independently build a sensor-actuator loop using a microcontroller and a pre-trained ML model.
- **Synthesis**: Readers can explain the latency trade-offs between cloud inference and edge inference.
- **Safety**: Readers can identify and mitigate basic electrical and kinetic risks.

### Documentation Quality
- **Clarity**: 90% of testers must complete "Hello World" (blinking an LED with ML inference) in under 1 hour.
- **Completeness**: Zero "magic steps" every wire, line of code, and library dependency is explicitly documented.
- **Visuals**: Minimum one diagram or photo per 300 words of technical explanation.

### Engagement
- **Completion**: >70% of readers who start a module finish the final "Challenge" project.
- **Community**: A growing repository of user-submitted "remixes" of the core projects.

## Operational Framework

### Constraints & Non-Negotiables
1.  **Technology Stack**: Python (MicroPython/CircuitPython) for beginners; C++ (Arduino/ESP-IDF) for intermediate optimization.
2.  **Documentation Platform**: Docusaurus strictly required. Markdown for all content.
3.  **Language**: English (US). Jargon must be defined in a sidebar or glossary on first use.
4.  **Hardware Limit**: Core projects must run on ESP32-S3 or Raspberry Pi Zero 2 W (or equivalent low-cost tier).
5.  **Time-to-Skill**: "Time to first blink" < 15 minutes. "Time to first inference" < 2 hours.

### Stakeholder Map
| Stakeholder | Role | Goal | Success Measure |
| :--- | :--- | :--- | :--- |
| **Beginner Reader** | Primary User | Build cool things, learn AI basics | "It worked on the first try!" |
| **Educator** | Secondary User | Teach a semester course | "The curriculum was ready to use." |
| **Maintainer** | Doc Steward | Keep content fresh & valid | Zero broken links, valid CI/CD. |
| **Contributor** | Community | Add new sensors/models | PRs merged within 7 days. |
| **Technical Reviewer** | QA | Validate safety & correctness | No safety incidents reported. |

### Brand Voice & Style Guide
- **Tone**: **The Friendly Shop Mentor.** We are authoritative but approachable. We don't say "It's easy"; we say "Let's break this down."
- **Vocabulary**: Precise but accessible. Use "microcontroller" instead of "MCU" initially, then introduce the acronym.
- **Micro-Style**:
    -   **Do**: Use active voice ("Connect the wire..."). Keep sentences < 20 words.
    -   **Don't**: Use passive voice ("The wire should be connected..."). Use academic wall-of-text paragraphs.
- **Code Style**: PEP-8 for Python. All comments explain *why*, not *what*.

### Docusaurus Documentation Architecture
- **Structure**:
    -   `/docs/intro`: Vision, Safety, BOM.
    -   `/docs/level-1`: Basics (Sensors, Actuators).
    -   `/docs/level-2`: Edge AI (TFLite Micro, Edge Impulse).
    -   `/docs/level-3`: Integration (Robotics, IoT Fleets).
    -   `/docs/reference`: API Docs, Datasheets.
- **Interactive Components**: Embedded Wokwi or similar simulators for browser-based hardware testing.
- **Versioning**: Major version per book edition. Minor version for new tutorials.

### Hands-On Learning Framework
1.  **The Hook**: "What will you build?" (Video/GIF of final result).
2.  **The BOM**: "What do you need?" (Links to parts).
3.  **The Theory**: "How does it work?" (Brief, visual concept).
4.  **The Build**: "Wire it up." (Fritzing + Photos).
5.  **The Code**: "Make it think." (Step-by-step code explanation).
6.  **The Test**: "Does it work?" (Validation steps).
7.  **The Challenge**: "Make it yours." (Ideas for extension).

## Governance

### Amendment Procedure
- Changes to **Core Principles** require a MAJOR version bump and full stakeholder review.
- Changes to **Operational Framework** (tools, style) require a MINOR version bump.
- Clarifications and typo fixes are PATCH updates.
- All Pull Requests must reference the specific Principle they advance or protect.

### Compliance
- **Constitution Check**: Every new chapter or module plan must explicitly list which Principles it utilizes and verify it violates none.
- **Review Gate**: Technical Reviewers have veto power if Safety or Reproducibility principles are violated.

**Version**: 1.0.0 | **Ratified**: 2025-12-07 | **Last Amended**: 2025-12-07