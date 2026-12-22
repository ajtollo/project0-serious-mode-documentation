# Project 0 — Serious Mode Documentation

> **Repository:** `project0-serious-mode-documentation`  
> **Status:** Initial documentation foundation  
> **Content format:** Markdown

This repository is the central documentation source for **Project 0 — Serious Mode**. It is designed to be readable directly on GitHub now and reusable by a documentation website later.

The goal is to keep project knowledge, specifications, architecture notes, and decisions in one version-controlled place.

---

## Documentation

| Section | Description | Status |
| --- | --- | --- |
| [Project Overview](#project-overview) | Purpose, goals, and scope of the project | Draft |
| [Architecture](#architecture) | System structure and technical decisions | To be documented |
| [Features](#features) | Feature specifications and behavior | To be documented |
| [Development Workflow](#development-workflow) | Contribution and development conventions | Initial |
| [Decision Records](#decision-records) | Important project and technical decisions | To be documented |
| [Core Defense](docs/core-defense-system.md) | Core objective, Core AP and mission Core Skills | Initial design |
| [Design Gaps](docs/design-gaps.md) | Open conflicts and missing design | Active |

## Project Overview

### Purpose

Document the purpose, intended experience, and boundaries of Project 0 — Serious Mode.

### Vision

_To be completed using confirmed project direction._

### Goals

- Define the primary problem or experience the project addresses.
- Identify the intended users and audience.
- Describe the core product loop or primary workflow.
- Establish clear project milestones and success criteria.

### Scope

**In scope**

_To be confirmed._

**Out of scope**

_To be confirmed._

### Open questions

- What is the definitive product description?
- What does “Serious Mode” mean in the context of Project 0?
- Which features and deliverables are required for the first milestone?

---

## Architecture

This section will describe the system's major components, responsibilities, dependencies, and communication.

### System overview

_To be documented after the technology stack and runtime boundaries are confirmed._

### Components

| Component | Responsibility | Technology | Status |
| --- | --- | --- | --- |
| Application | Primary product/runtime | TBD | Not documented |
| Data layer | Persistence and data access | TBD | Not documented |
| External services | Third-party integrations | TBD | Not documented |

### Architecture principles

- Keep component responsibilities clear.
- Document important dependencies and system boundaries.
- Record significant technical choices in Decision Records.
- Do not describe proposed architecture as implemented architecture.

---

## Features

Create a dedicated Markdown page for each major feature or system.

Suggested feature specification:

1. **Purpose** — Why the feature exists.
2. **User behavior** — What the user can do and what the system does.
3. **Requirements** — Functional and non-functional requirements.
4. **States and edge cases** — Expected states, errors, and unusual scenarios.
5. **Data and dependencies** — Relevant models, services, and integrations.
6. **Acceptance criteria** — Conditions that define completion.
7. **Testing** — How the feature should be verified.

No feature specifications have been formally added yet.

---

## Development Workflow

### Branching

- Keep `main` stable.
- Use short-lived branches for isolated changes.
- Suggested prefixes: `feature/`, `fix/`, `docs/`, and `chore/`.

### Commit messages

Use clear, descriptive commit messages. Suggested prefixes:

- `feat:` — New functionality
- `fix:` — Bug fix
- `docs:` — Documentation changes
- `refactor:` — Code restructuring
- `test:` — Tests
- `chore:` — Maintenance and tooling

### Documentation updates

When adding or changing a feature, update its documentation in the same change whenever practical.

Before submitting a documentation change:

- Check for an existing page covering the topic.
- Verify statements against implementation or accepted decisions.
- Use relative links for internal documentation.
- Check that links and code examples work.
- Mark uncertain information as a proposal or open question.

### AI-assisted work

AI-generated documentation is a draft until reviewed. Do not treat inferred requirements, assumptions, or suggestions as confirmed project decisions.

---

## Decision Records

Use decision records for choices that have a lasting impact on the project, such as architecture, technology, data models, workflows, or scope.

### Decision record template

```markdown
# NNNN — Decision title

- Status: Proposed | Accepted | Rejected | Superseded
- Date: YYYY-MM-DD
- Owner: TBD

## Context

What situation or problem requires a decision?

## Decision

What was selected?

## Alternatives considered

What other options were evaluated?

## Consequences

What becomes easier, harder, or constrained as a result?

## References

- Related documentation or implementation
```

Only mark a decision as **Accepted** after it has actually been agreed upon.

---

## Documentation Structure

As the documentation grows, organize pages using a structure similar to this:

```text
project0-serious-mode-documentation/
├── README.md
└── docs/
    ├── index.md
    ├── project/
    │   ├── vision.md
    │   └── glossary.md
    ├── architecture/
    │   └── overview.md
    ├── features/
    │   └── feature-name.md
    ├── development/
    │   └── workflow.md
    ├── decisions/
    │   └── 0001-decision-title.md
    └── assets/
```

This structure is a suggested direction, not a requirement to create every file immediately.

## Future Documentation Website

The documentation should remain portable and independent of a specific website generator.

A future documentation site can:

- Read Markdown files as its content source.
- Build navigation from a sidebar or configuration file.
- Render relative links, code blocks, tables, and diagrams.
- Publish the documentation without changing the underlying content.

Possible platforms include **MkDocs**, **VitePress**, and **Docusaurus**. The final choice can be made when the project needs a published documentation site.

Until then, standard GitHub-flavored Markdown is the source format.

---

## Maintenance Rules

1. Keep documentation factual and current.
2. Prefer focused pages over one oversized document as the project grows.
3. Use lowercase kebab-case for new filenames.
4. Use relative links between Markdown pages.
5. Keep images and diagrams in the `docs/assets/` directory.
6. Never commit credentials, tokens, private keys, or secret configuration.
7. Clearly label drafts, proposals, and accepted decisions.
