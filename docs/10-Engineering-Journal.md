# Engineering Journal

> Records the chronological history of engineering activities performed during the development of the portfolio application.

**Handbook Version:** 1.0.0
**Document Version:** 1.7.0
**Project Version:** 1.7.6
**Status:** Reviewed
**Last Updated:** 2026-12-10

---

# Purpose

The Engineering Journal records the chronological history of engineering activities performed during the development of the portfolio application.

Each journal entry is derived from observable repository evidence, primarily the Git commit history and release records.

The Engineering Journal provides a historical record of engineering work while remaining independent from architectural documentation, operational procedures, engineering principles, and future planning.

This chapter documents:

- Engineering activities.
- Repository chronology.
- Engineering milestones.
- Relationships between engineering work and governed handbook records.

This chapter does not document:

- System architecture.
- Architectural decisions.
- Operational procedures.
- Engineering principles.
- Planned engineering work.

These subjects remain documented within the Architecture, Architecture Decision Records (ADRs), Developer Guide, Engineering Principles, and Future Roadmap.

# Engineering Journal Overview

The Engineering Journal provides the chronological record of engineering activities performed during the development of the portfolio application.

Unlike architectural documentation or operational guidance, the Engineering Journal records engineering work as it occurred, using observable repository evidence as its primary source.

The Engineering Journal preserves the history of repository evolution while remaining independent from architectural rationale, implementation details, engineering principles, and future planning.

---

## Journal Model

The observable journal model is shown below.

```text
Engineering Activity
         │
         ▼
Git Commit
         │
         ▼
Repository History
         │
         ▼
Engineering Journal
```

The Engineering Journal records completed engineering work without reproducing implementation details or architectural decisions.

---

## Journal Scope

Each Engineering Journal entry records the following information.

| Information | Description |
|------------|-------------|
| Engineering Activity | The observable engineering work performed within the repository. |
| Repository Evidence | The Git commit or release record supporting the activity. |
| Chronology | The position of the activity within the engineering timeline. |
| Related Handbook Records | Documentation associated with the recorded engineering work. |

The Engineering Journal does not reproduce:

- System architecture.
- Architectural rationale.
- Operational procedures.
- Engineering principles.
- Planned engineering work.

These subjects remain documented within the Architecture, Architecture Decision Records (ADRs), Developer Guide, Engineering Principles, and Future Roadmap.

---

## Current Journal State

At the time of writing, the Engineering Journal records the observable engineering evolution of the portfolio application from repository initialization through subsystem implementation, governance documentation, handbook development, the move to the kevinkirui.engineer domain, and the v1.6.0, v1.7.0, v1.7.1, v1.7.2, v1.7.3, v1.7.4, v1.7.5 and v1.7.6 releases.

Only completed engineering work supported by repository evidence is recorded within the journal.

---

## Observable Characteristics

The current Engineering Journal exhibits the following characteristics.

- Repository-derived engineering history.
- Chronological engineering records.
- Evidence-backed journal entries.
- Separation between engineering history and implementation.
- Relationships to governed handbook records.

# Journal Lifecycle

The Engineering Journal records completed engineering activities derived from observable repository evidence.

Each journal entry originates from completed engineering work recorded within the Git repository before becoming part of the governed engineering history maintained by the Portfolio Engineering Handbook.

The Engineering Journal preserves repository chronology without reproducing implementation details or operational procedures.

---

## Lifecycle Overview

The observable journal lifecycle is shown below.

```text
Engineering Work
        │
        ▼
Git Commit
        │
        ▼
Repository History
        │
        ▼
Engineering Journal
```

The Engineering Journal records completed engineering work while the Git repository remains the authoritative source of engineering history.

---

## Current Lifecycle State

At the time of writing, the Engineering Journal records engineering activities spanning repository initialization, application development, subsystem implementation, documentation development, governance establishment, and handbook authoring.

Only engineering activities supported by completed repository commits are included within the journal.

---

## Lifecycle Responsibility

The Git repository maintains:

- Repository history.
- Engineering chronology.
- Commit records.
- Release tags.

The Engineering Journal maintains:

- Chronological engineering activities.
- Repository-derived engineering milestones.
- Relationships to governed handbook records.
- Historical engineering context.

This separation preserves a clear distinction between repository history and documented engineering history.

---

## Lifecycle Transitions

Engineering activities progress through the following observable stages.

| Stage | Description |
|-------|-------------|
| Engineering Work | Repository implementation or documentation activity is performed. |
| Repository Commit | Completed work is recorded within the Git repository. |
| Historical Evidence | Repository history provides observable evidence of the completed activity. |
| Journal Entry | The completed activity is recorded within the Engineering Journal. |

Engineering activities become journal records only after observable repository evidence exists.

---

## Observable Characteristics

The current journal lifecycle exhibits the following characteristics.

- Repository-derived engineering history.
- Evidence-backed journal entries.
- Chronological engineering records.
- Separation between implementation and historical documentation.
- Relationships to governed handbook records.

# Engineering Activities

The Engineering Journal records engineering activities performed throughout the development of the portfolio application.

These activities are grouped into observable categories derived from the repository history. The categories provide an overview of repository evolution before the detailed chronological Engineering Timeline.

---

## Activity Overview

The observable engineering activity model is shown below.

```text
Engineering Activities
        │
        ├──────────────┐
        ▼              ▼
Application      Feature
Development      Development
        │              │
        ├──────────────┤
        ▼              ▼
Documentation    Governance
Development      Development
```

The Engineering Journal groups completed engineering work into these categories without reproducing implementation details.

---

## Application Development

Application Development records engineering work associated with establishing and evolving the portfolio application.

Observable activities include:

- Repository initialization.
- Framework configuration.
- Design system implementation.
- Shared component development.
- Application layout refinement.

These activities established the technical foundation of the portfolio application.

---

## Feature Development

Feature Development records engineering work associated with expanding portfolio functionality and published content.

Observable activities include:

- Case study publishing.
- Content repository implementation.
- Navigation improvements.
- Reading experience enhancements.
- Search engine optimization.
- Structured metadata implementation.

These activities expanded the observable capabilities of the portfolio application.

---

## Documentation Development

Documentation Development records engineering work associated with producing and maintaining the Portfolio Engineering Handbook.

Observable activities include:

- Architecture documentation.
- System documentation.
- Release documentation.
- Developer documentation.
- Engineering Principles.
- Future Roadmap.
- Engineering Journal.

These activities preserve engineering knowledge beyond repository implementation.

---

## Governance Development

Governance Development records engineering work associated with establishing engineering governance practices.

Observable activities include:

- Handbook standards.
- Architecture Decision Record framework.
- Decision Log.
- Release History.
- Engineering Principles governance.

These activities established the governance model supporting the Portfolio Engineering Handbook.

---

## Observable Characteristics

The current Engineering Journal records engineering activities exhibiting the following characteristics.

- Repository-derived engineering work.
- Chronological engineering evolution.
- Application development.
- Feature development.
- Documentation development.
- Engineering governance development.

# Engineering Timeline

The Engineering Timeline records the chronological sequence of engineering activities performed during the development of the portfolio application.

Each timeline entry is derived from observable Git repository evidence and represents completed engineering work.

The Engineering Timeline records repository evolution without reproducing implementation details, architectural rationale, or operational procedures.

---

## Chronological Engineering Record

| # | Engineering Activity | Repository Evidence | Category |
|---|----------------------|--------------------|----------|
| 1 | Initialized the portfolio application using Create Next App. | `b816cbc` | Application Development |
| 2 | Initialized the Next.js portfolio project. | `a9f8536` | Application Development |
| 3 | Configured the global design system. | `ad489d0` | Application Development |
| 4 | Introduced the reusable container component. | `3e09380` | Application Development |
| 5 | Completed the design system foundation. | `45b5241` | Application Development |
| 6 | Refined the homepage layout and content hierarchy. | `209d5be` | Application Development |
| 7 | Introduced the case study repository layer. | `80fc75d` | Feature Development |
| 8 | Published the Clinical Workflow Signal Audit case study. | `c8e834a` | Feature Development |
| 9 | Completed the Clinical Workflow Signal Audit case study. | `f17cd1d` | Feature Development |
| 10 | Finalized the Kenya Health Facilities Dashboard case study. | `fd0378e` | Feature Development |
| 11 | Completed the Remote HealthAI Role Matcher case study. | `2c6a499` | Feature Development |
| 12 | Recorded repository stability and metadata improvements. | `5c8a4c7` | Feature Development |
| 13 | Tagged software release **v1.4.0**. | `04d9b10` | Release |
| 14 | Added About and Contact pages and improved site navigation. | `cdbc97a` | Feature Development |
| 15 | Tagged software release **v1.5.0**. | `ea9a3de` | Release |
| 16 | Approved the Portfolio Engineering Handbook Standard v1.0. | `8ce0f1e` | Governance Development |
| 17 | Approved the finalized Portfolio Engineering Handbook Standard v1.0. | `297b16e` | Governance Development |
| 18 | Created the Architecture Decision Record framework. | `a049bc3` | Governance Development |
| 19 | Documented the portfolio architecture. | `77be44b` | Documentation Development |
| 20 | Documented the Case Study System. | `28333cd` | Documentation Development |
| 21 | Documented the SEO System. | `6efd595` | Documentation Development |
| 22 | Documented the Reading Experience subsystem. | `06230f6` | Documentation Development |
| 23 | Documented the Architecture Decision Log. | `6c84cbf` | Governance Development |
| 24 | Documented the Release History. | `28a11a2` | Documentation Development |
| 25 | Documented the Future Roadmap. | `3794073` | Documentation Development |
| 26 | Documented the Developer Guide. | `b85e81e` | Documentation Development |
| 27 | Documented the Engineering Principles. | `5fe1a78` | Documentation Development |
| 28 | Verified v1.6.1 maintenance preparation, including CSS token consistency, TypeScript build verification, and roadmap status reconciliation. | `74570dc` | Maintenance |
| 29 | Tagged software release **v1.6.0**. | `980fd23` | Release |
| 30 | Added Week 4 portfolio evidence and case study visuals (PR #1). | `22f2e26` | Feature Development |
| 31 | Published the Biomedical Maintenance Triage case study. | `6a37b05` | Feature Development |
| 32 | Added a working contact form that sends through Resend. | `d52feb7` | Feature Development |
| 33 | Fixed accessibility contrast, the skip link, and mobile case study overflow. | `35a3e2d`, `3ce5215` | Maintenance |
| 34 | Hardened SEO metadata and added Vercel Web Analytics. | `8027f76`, `c170f52`, `9a11ff3` | Feature Development |
| 35 | Added the technical blog and its first post. | `c9dbe87` | Feature Development |
| 36 | Redesigned the site with pastel design tokens, pill navigation and a centred hero, and restyled the case study, /work and /contact pages (PR #2, PR #3). | `db51c4d`, `8a8d21d` | Application Development |
| 37 | Added CV downloads in four formats (PR #4). | `b273ba3` | Feature Development |
| 38 | Published the AI Image Understanding & Content Matching Engine and Biomedical Maintenance Reporting Pipeline case studies (PR #5). | `5281639` | Feature Development |
| 39 | Added Upstash rate limiting to the contact form, a Preview dry-run mode, the Vitest test suite, and the Preview smoke test workflow (PR #6). | `f8e4db0` (`940865f`, `979d33f`, `2be765b`) | Feature Development |
| 40 | Added a certificates section to the About page (PR #7). | `e2507ce` | Feature Development |
| 41 | Patched the cross-spawn and minimatch dependency advisories (PR #8). | `47c6a40` | Maintenance |
| 42 | Added the TIL section and the `FlowDiagram` and `Figure` MDX components (PR #9). | `3e6e3d8` | Feature Development |
| 43 | Added case summaries, flow diagrams and generated Open Graph images after a site review (PR #15). | `c993e2c` | Feature Development |
| 44 | Rebuilt the Clinical Workflow Signal Audit case study (PR #19). | `65ed50b` | Feature Development |
| 45 | Added the Experience page and updated the CVs to match it (PR #22, PR #23). | `58d4cdc`, `211b8aa` | Feature Development |
| 46 | Added the dashboard speed fix to the Kenya Health Facilities Dashboard case study (PR #25). | `47cb0a8` | Feature Development |
| 47 | Recorded ADR-004 (Contact Form Server Route) and ADR-005 (Additional Content Collections and Pages), and the v1.7.0 release, in the handbook (PR #26). | `6d9d208` | Governance Development |
| 48 | Tagged software release **v1.7.0**. | `125df13` | Release |
| 49 | Changed ADR status labels to Accepted and added Evidence sections, to match the handbook standard (PR #27). | `1d0d811` | Governance Development |
| 50 | Reviewed the Future Roadmap against v1.7.0 (PR #28). | `0e66d49` | Documentation Development |
| 51 | Documented the test suite and the Preview smoke test in the Developer Guide, completing RW-011 (PR #29). | `394d030` | Documentation Development |
| 52 | Brought the Engineering Journal up to date with entries 29 to 51, completing RW-012 (PR #30). | `112ccab` | Documentation Development |
| 53 | Completed the ADR template sections for ADR-001 to ADR-005, completing RW-009 (PR #31). | `348cd93` | Governance Development |
| 54 | Reviewed the Architecture, Case Study System, SEO System and Reading Experience chapters against v1.7.0, completing RW-010 (PR #32). | `d88b8bb` | Documentation Development |
| 55 | Published Open Graph images and per-page Twitter titles on the static pages through `socialMetadata()` (PR #33). | `8902d3c` | Maintenance |
| 56 | Added the Release Checklist to the Developer Guide, completing RW-008 (PR #34). | `ecd1c03` | Documentation Development |
| 57 | Tagged software release **v1.7.1** (PR #35). | `25697af` | Release |
| 58 | Recorded the v1.7.1 release in the Engineering Journal (PR #36). | `f4df893` | Documentation Development |
| 59 | Moved the site to the custom domain kevinkirui.engineer by changing `site.url`, which sets the canonical tags, Open Graph URLs, sitemap and robots.txt, and updated the README and CV text links (PR #37). | `dab96cb` | Maintenance |
| 60 | Recorded the domain move in the Engineering Journal (PR #38). | `20271c3` | Documentation Development |
| 61 | Tagged software release **v1.7.2** (PR #39). | `e43a8f5` | Release |
| 62 | Recorded the v1.7.2 release in the Engineering Journal and reviewed the Future Roadmap against it, adding RW-013 (PR #40). | `86fac8b` | Documentation Development |
| 63 | Rebuilt the HealthTech CV PDF and Word files with the kevinkirui.engineer domain and made the CV build script break long contact lines at a separator, completing RW-013 (PR #41). | `6393ede` | Maintenance |
| 64 | Tagged software release **v1.7.3** (PR #42). | `a9466ba` | Release |
| 65 | Recorded the v1.7.3 release in the Engineering Journal and reviewed the Future Roadmap against it (PR #43). | `2185452` | Documentation Development |
| 66 | Published six TIL notes on medical engineering, healthcare AI and backend work (PR #44). | `c3d37d8` | Feature Development |
| 67 | Tagged software release **v1.7.4** (PR #45). | `bbdf556` | Release |
| 68 | Recorded the v1.7.4 release in the Engineering Journal and reviewed the Future Roadmap against it (PR #46). | `5f5be61` | Documentation Development |
| 69 | Rewrote the homepage hero and one About page paragraph in plain language for readers without a technical background (PR #47). | `3a7de11` | Maintenance |
| 70 | Tagged software release **v1.7.5** (PR #48). | `93fd93c` | Release |
| 71 | Rewrote the About page in plain language and moved the biomedical engineering training paragraph to second place (PR #49). | `666a7f2` | Maintenance |
| 72 | Tagged software release **v1.7.6** (PR #50). | `2a483c3` | Release |

Entries 29 to 51 were added on 2026-12-10. Entry 29 records the v1.6.0 tag of 2026-07-24, which precedes entry 28 (`74570dc`, 2026-08-11). It follows entry 28 because entry numbers are not reassigned once recorded. Entries 30 onward are in chronological order.

Where a pull request was merged with a merge commit, the merge commit is the evidence. PR #3 was merged by rebase, so its last commit is cited. Smaller content and copy edits in the same period are left to the Git history.

---

## Timeline Characteristics

The Engineering Timeline exhibits the following observable characteristics.

- Repository-derived engineering history.
- Chronological ordering based on Git commits.
- Evidence-backed engineering activities.
- Separation between implementation and historical documentation.
- Coverage of application, feature, governance, documentation, and release activities.

The Git repository remains the authoritative source for engineering chronology, while the Engineering Journal provides the governed historical record within the Portfolio Engineering Handbook.

## Maintenance Verification Evidence

The v1.6.1 maintenance preparation entry was verified using the following commands.

| Verification | Command | Scope | Result |
|--------------|---------|-------|--------|
| Restricted local production build | `npm.cmd run build` | Application build from repository root without escalated network access. | Failed because `next/font/google` could not fetch Google Fonts in the restricted local environment. |
| Network-enabled production build control test | `npm.cmd run build` | Application build from repository root with network access allowed. | Passed, including compilation, TypeScript, page data collection, and static page generation. |
| Lint verification | `npm.cmd run lint` | Repository lint configuration from project root. | Passed. |
| Legacy CSS token audit | `rg -n -g '*.css' -g '*.tsx' -g '*.ts' -- "--text|--cyan|--navy"` | All CSS, TSX, and TS files in the repository. | No remaining legacy token references found. |
| Targeted implementation audit | `rg -n -- "--navy|site\.title|linkedin:|generateMetadata|generateStaticParams|--layout-max-width" app components data styles lib` | Application, component, data, style, and library directories. | Confirmed current usage of `--layout-max-width`, LinkedIn URLs, and dynamic route metadata/static parameter functions; no `--navy` or `site.title` references remained. |
| Roadmap status audit | `rg -n -- "\*\*Status:\*\*|\*\*Document Status:\*\*|# Purpose|# Revision History" docs\08-Future-Roadmap.md docs\09-Developer-Guide.md docs\10-Engineering-Journal.md docs\01-Engineering-Principles.md docs\glossary.md docs\README.md` | Roadmap and referenced handbook records. | Confirmed referenced handbook records exist and are marked reviewed or active. |
| Metadata source audit | `rg -n -- "projects\.ts|dual source|duplicate metadata|frontmatter.*source|single source|Single Source|data/projects|case study metadata" docs lib data content app components` and `Get-ChildItem data` | Documentation, source directories, content, and data directory. | Confirmed no current `data/projects.ts` file and case study metadata is documented as MDX-frontmatter-derived. |

# Journal Governance

The Engineering Journal is a governed handbook record that documents the chronological history of completed engineering activities performed within the portfolio repository.

Journal entries are derived from observable repository evidence and maintained independently from architectural documentation, operational guidance, engineering principles, and future planning.

---

## Governance Overview

The observable journal governance model is shown below.

```text
Git Repository
       │
       ▼
Repository History
       │
       ▼
Engineering Journal
       │
       ▼
Governed Handbook Record
```

The Engineering Journal records completed engineering history while the Git repository remains the authoritative source of repository chronology.

---

## Governance Responsibilities

Engineering history is governed through the separation of repository evidence and handbook documentation.

| Record | Responsibility |
|---------|----------------|
| Git Repository | Maintains commit history, release tags, repository chronology, and engineering evidence. |
| Engineering Journal | Records completed engineering activities as a chronological historical record. |
| Release History | Records tagged software releases and release milestones. |
| Future Roadmap | Records identified engineering work that has not yet been completed. |

This separation preserves clear boundaries between completed engineering history, released software, and planned engineering work.

---

## Journal Maintenance

Engineering Journal entries should satisfy the following conditions.

- The activity has been completed.
- Repository evidence exists.
- The activity can be traced to a Git commit or release record.
- The entry accurately reflects the observable repository history.
- Supporting handbook relationships remain valid.

Engineering activities are recorded after completion and are not removed from the historical record.

---

## Relationship to Other Handbook Records

The Engineering Journal provides historical context for other governed handbook records.

Supporting relationships include:

- Architecture documentation describing implemented systems.
- Architecture Decision Records documenting significant engineering decisions.
- Release History documenting tagged software releases.
- Developer Guide documenting operational procedures.
- Engineering Principles documenting recurring engineering practices.

The Engineering Journal records engineering history without reproducing architecture, implementation, or governance documentation.

---

## Observable Characteristics

The current journal governance model exhibits the following characteristics.

- Repository-derived engineering history.
- Evidence-backed journal entries.
- Chronological historical record.
- Independent engineering history.
- Relationships to governed handbook records.

# Related Documents

The following Portfolio Engineering Handbook documents interact directly with the Engineering Journal.

These documents provide complementary architectural, governance, operational, release, planning, and engineering practice information while maintaining clear separation of responsibilities.

| Document | Relationship |
|----------|--------------|
| 00-Handbook-Standards.md | Defines the documentation standards, governance model, evidence policy, and revision practices followed by the Engineering Journal. |
| 01-Engineering-Principles.md | Documents recurring engineering practices derived from the engineering activities recorded within the journal. |
| 02-Architecture.md | Documents the implemented architecture referenced by historical engineering activities. |
| 03-Decision-Log.md | Records Architecture Decision Records associated with significant engineering milestones documented within the journal. |
| 07-Release-History.md | Documents tagged software releases that correspond to engineering milestones recorded within the journal. |
| 08-Future-Roadmap.md | Records planned engineering work, providing the counterpart to the completed work documented within the journal. |
| 09-Developer-Guide.md | Documents the operational development procedures used to perform many of the engineering activities recorded within the journal. |

The following repository records provide the primary evidence supporting the Engineering Journal.

| Repository Record | Relationship |
|-------------------|--------------|
| Git Repository | Provides the authoritative repository history from which all Engineering Journal entries are derived. |
| Git Commit History | Records the completed engineering activities documented throughout the Engineering Timeline. |
| Git Tags | Record software release milestones referenced by the Engineering Journal and Release History. |

The Engineering Journal records completed engineering history without reproducing architectural documentation, implementation details, operational guidance, engineering principles, or future planning maintained elsewhere within the Portfolio Engineering Handbook.

# Revision History

| Version | Date | Changes |
|---------|------|---------|
| 1.7.0 | 2026-12-10 | Added entries 68 to 72, covering PRs #46, #47 and #49 and the v1.7.5 and v1.7.6 releases. Updated the current journal state. |
| 1.6.0 | 2026-12-10 | Added entries 65 to 67, covering PRs #43 and #44 and the v1.7.4 release. Updated the current journal state. |
| 1.5.0 | 2026-12-10 | Added entries 62 to 64, covering PRs #40 and #41 and the v1.7.3 release. Updated the current journal state. |
| 1.4.0 | 2026-12-10 | Added entries 60 and 61, covering PR #38 and the v1.7.2 release. Updated the current journal state. |
| 1.3.0 | 2026-12-10 | Added entries 58 and 59, covering PR #36 and the move to kevinkirui.engineer (PR #37). Updated the current journal state. |
| 1.2.0 | 2026-12-10 | Added entries 52 to 57, covering PRs #30 to #34 and the v1.7.1 release. Updated the current journal state. |
| 1.1.0 | 2026-12-10 | Added entries 29 to 51, covering the v1.6.0 and v1.7.0 releases, ADR-004 and ADR-005, and the handbook work after v1.7.0. Added a note on entry order and evidence. Updated the current journal state. Completes RW-012. |
| 1.0.2 | 2026-12-10 | Entry 28 evidence changed from "Current working tree" to `74570dc`, the commit that recorded the v1.6.1 maintenance work. |
| 1.0.1 | 2026-07-29 | Added v1.6.1 maintenance verification evidence, including the exact validation commands, scopes, and observed results used during CSS token consistency and roadmap status reconciliation. |
| 1.0.0 | 2026-07-24 | Initial implementation of the Engineering Journal documenting the engineering activity model, journal lifecycle, engineering activity categories, chronological engineering timeline, journal governance, and supporting handbook relationships. |

---

**Document Status:** Reviewed

This chapter has been reviewed against the current Git repository, Git commit history, release records, and governed handbook records maintained within the Portfolio Engineering Handbook.

The Engineering Journal accurately reflects the observable engineering history of the portfolio application at the time of writing.

Each Engineering Journal entry is supported by observable repository evidence and records completed engineering work without reproducing architectural documentation, operational procedures, engineering principles, or future planning.

Future revisions to this document should occur only when new completed engineering activities become part of the repository history, additional software releases are recorded, or relationships between the Engineering Journal and other governed handbook records change.
