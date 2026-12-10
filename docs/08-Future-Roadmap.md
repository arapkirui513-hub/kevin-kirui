# Future Roadmap

> Records identified engineering work that has not yet been completed within the portfolio repository or the Portfolio Engineering Handbook.

**Handbook Version:** 1.0.0
**Document Version:** 1.1.1
**Project Version:** 1.7.0
**Status:** Reviewed
**Last Updated:** 2026-12-10

---

# Purpose

The Future Roadmap records identified engineering work that has not yet been completed within the portfolio repository or the Portfolio Engineering Handbook.

The roadmap provides a governed record of planned engineering activities derived from observable repository evidence, existing handbook records, and documented placeholders.

This chapter serves as the planning record for engineering work that has been identified but remains incomplete.

This chapter documents:

- Planned engineering activities.
- Planned documentation work.
- Planned governance work.
- Observable incomplete records.
- Relationships between planned work and governed handbook records.

This chapter does not document:

- Completed engineering activities.
- Architectural rationale.
- System implementation.
- Software releases.
- Engineering principles.

Completed work remains documented within the Engineering Journal, subsystem chapters, Release History, and Architecture Decision Records (ADRs).

# Future Roadmap Overview

The Future Roadmap provides a centralized record of identified engineering work that has not yet been completed within the portfolio repository or the Portfolio Engineering Handbook.

Each roadmap item represents observable planned work derived from existing repository evidence, governed handbook records, or documented placeholders.

The Future Roadmap records planned engineering work while distinguishing it from completed engineering activities documented within the Engineering Journal.

---

## Roadmap Structure

The observable roadmap model is shown below.

```text
Repository Evidence
          │
          ▼
Identified Engineering Work
          │
          ▼
Planned Roadmap Item
          │
          ▼
Future Roadmap
```

The Future Roadmap records identified engineering work while the Git repository remains the authoritative source for completed engineering activities.

---

## Roadmap Scope

The Future Roadmap records the following information for each planned engineering activity.

| Information | Description |
|------------|-------------|
| Planned Work | Engineering activity that has been identified but not completed. |
| Repository Evidence | Existing evidence supporting the planned work. |
| Planning Status | Current planning state of the identified work. |
| Related Handbook Records | Handbook documents associated with the planned work where applicable. |

The Future Roadmap does not reproduce:

- Completed engineering activities.
- Architectural decisions.
- Implementation documentation.
- Release history.
- Engineering principles.

These remain documented within the Engineering Journal, Architecture Decision Records, subsystem chapters, Release History, and Engineering Principles.

---

## Current Planning State

At the time of writing, the observable roadmap consists of quality assurance and documentation alignment work identified after the v1.7.0 release.

The Architecture Decision Records (ADR-001 to ADR-005) are recorded with Accepted status. ADR-001 to ADR-003 still lack some ADR template sections, which is recorded as RW-009.

The handbook documentation completion items previously recorded in this roadmap have been completed. The referenced handbook records now exist and are marked as reviewed.

The Future Roadmap records only engineering work that can be supported by observable repository evidence.

---

## Observable Characteristics

The current Future Roadmap exhibits the following characteristics.

- Repository-derived planning records.
- Evidence-backed planned work.
- Separation between planned and completed engineering activities.
- Relationships to governed handbook records.
- Git repository and handbook records as the primary planning evidence.

# Roadmap Lifecycle

The Future Roadmap records identified engineering work that has not yet been completed within the portfolio repository or the Portfolio Engineering Handbook.

Each roadmap item is derived from observable repository evidence, including incomplete handbook records or other documented planning artifacts.

The Future Roadmap records these activities while the Git repository and governed handbook records remain the authoritative sources for engineering progress.

---

## Lifecycle Overview

The observable roadmap lifecycle is shown below.

```text
Repository Evidence
          │
          ▼
Identified Engineering Work
          │
          ▼
Roadmap Item
          │
          ▼
Future Roadmap
```

The Future Roadmap records identified engineering work without recording completed implementation.

---

## Current Lifecycle State

At the time of writing, the observable roadmap consists of quality assurance and documentation work that has been identified but not yet completed.

Current planning evidence includes:

- Quality assurance procedures documented within the Developer Guide, which do not yet include the automated test suite or the Preview smoke test workflow.
- Handbook chapters last reviewed at Project Version 1.6.0 that do not cover features released in v1.7.0.
- ADR template sections missing from ADR-001 to ADR-003.
- Engineering Journal entries that stop before the v1.6.0 and v1.7.0 releases.

The v1.6.1 maintenance work previously recorded as in progress was committed in `74570dc` and released as part of v1.7.0; no v1.6.1 tag was created.

Completed engineering work is recorded separately within the Engineering Journal.

---

## Lifecycle Responsibility

The Git repository and governed handbook records maintain:

- Repository history.
- Current engineering state.
- Documented placeholders.

The Future Roadmap maintains:

- Planned engineering activities.
- Planned documentation activities.
- Planned governance activities.
- Relationships to governed handbook records.

This separation maintains a clear distinction between planned engineering work and completed engineering history.

---

## Observable Characteristics

The current roadmap lifecycle exhibits the following characteristics.

- Repository-derived planning records.
- Evidence-backed roadmap items.
- Separation between planned and completed work.
- Relationships to governed handbook records.
- Git repository and handbook records as the authoritative planning sources.

# Roadmap Items

The Future Roadmap records engineering work that has been identified within the repository but has not yet been completed.

Each roadmap item is supported by observable repository evidence, including incomplete handbook records or documented placeholders.

The Future Roadmap does not introduce speculative engineering work or undocumented feature requests.

Architecture Decision Records ADR-001 to ADR-005 are recorded with Accepted status. Remaining ADR template work is recorded as RW-009.

---

## Planned Engineering Activities

| ID | Planned Work | Repository Evidence | Planning Status | Related Records |
|----|--------------|---------------------|-----------------|-----------------|
| RW-008 | Maintain a manual QA checklist before release | `09-Developer-Guide.md` documents quality assurance procedures, but the release-specific checklist remains manual. `.github/workflows/preview-smoke.yml` automates only the Preview contact form smoke test. | Planned | 09-Developer-Guide.md |
| RW-009 | Complete the ADR template sections for ADR-001 to ADR-003 | `00-Handbook-Standards.md` defines Problem, Alternatives Considered, Outcome, Related Engineering Principles and Related Documents; ADR-001 to ADR-003 do not contain them (`03-Decision-Log.md` 1.2.0). | Planned | adr/ADR-001.md, adr/ADR-002.md, adr/ADR-003.md, 03-Decision-Log.md |
| RW-010 | Re-review subsystem chapters against v1.7.0 | `02-Architecture.md`, `04-Case-Study-System.md`, `05-SEO-System.md` and `06-Reading-Experience.md` keep Project Version 1.6.0 and do not mention the blog, TIL, `/api/contact`, ADR-004 or ADR-005; the Decision Log lists "None yet" as related documents for ADR-004 and ADR-005. | Planned | 02-Architecture.md, 04-Case-Study-System.md, 05-SEO-System.md, 06-Reading-Experience.md, 03-Decision-Log.md |
| RW-012 | Bring the Engineering Journal up to date | The Chronological Engineering Record ends at entry 28 (v1.6.1 maintenance); it has no entries for the v1.6.0 or v1.7.0 tagged releases recorded in `07-Release-History.md`, or for ADR-004 and ADR-005. | Planned | 10-Engineering-Journal.md, 07-Release-History.md |

---

## Current Planning Characteristics

The current roadmap consists primarily of:

- Manual quality assurance before release.
- Documentation alignment following the v1.7.0 release.
- Completion of ADR template sections.

RW-007 (Prepare v1.6.1 maintenance release) has been removed from the active roadmap. Its changes were committed in `74570dc` and released in v1.7.0, and Engineering Journal entry 28 records the work.

RW-011 (Document automated tests and Preview smoke test in the Developer Guide) has been removed from the active roadmap. `09-Developer-Guide.md` 1.1.0 now documents `npm test` and the Preview smoke test workflow. Its Engineering Journal entry is part of RW-012.

Handbook completion items have also been removed from the active roadmap because the Future Roadmap, Developer Guide, Engineering Journal, Engineering Principles, glossary, and handbook README are present and marked as reviewed.

No active roadmap item exists for consolidating `projects.ts` with MDX frontmatter because the current repository does not contain `data/projects.ts`; case study metadata is derived from MDX frontmatter through the case study repository layer.

No implementation features or product enhancements are recorded unless supported by observable repository evidence.

---

## Relationship to Engineering History

Roadmap items represent engineering work that has been identified but not yet completed.

Once completed, these activities become part of the Engineering Journal and cease to be active roadmap items.

The Future Roadmap records planned engineering work while the Engineering Journal records completed engineering work.

# Roadmap Governance

The Future Roadmap records the governance of identified engineering work within the Portfolio Engineering Handbook.

Roadmap items are derived from observable repository evidence and governed handbook records.

The Future Roadmap provides a centralized planning record while the Git repository and governed handbook records remain the authoritative sources for engineering progress.

---

## Governance Overview

The observable governance model is shown below.

```text
Repository Evidence
          │
          ▼
Identified Engineering Work
          │
          ▼
Roadmap Item
          │
          ▼
Future Roadmap
          │
          ▼
Portfolio Engineering Handbook
```

The Future Roadmap records identified engineering work without reproducing implementation history or completed engineering activities.

---

## Governed Roadmap Records

Each roadmap item recorded within the Future Roadmap is supported by observable repository evidence.

The current roadmap records the following information for each planned activity.

- Planned engineering work.
- Repository evidence.
- Planning status.
- Related handbook records.

The Git repository and governed handbook records maintain the complete engineering context associated with each roadmap item.

---

## Repository Governance

The Git repository and governed handbook records maintain:

- Repository history.
- Current engineering state.
- Documented placeholders.
- Existing handbook documentation.

The Future Roadmap maintains:

- Planned engineering activities.
- Planned documentation activities.
- Planned governance activities.
- Relationships to governed handbook records.

This separation maintains a clear distinction between planned engineering work and completed engineering history.

---

## Roadmap Relationships

Roadmap items identify engineering work that has been planned but not yet completed.

Completed roadmap items should be removed from the active roadmap and recorded within the Engineering Journal as completed engineering activities.

The Future Roadmap records planned work without replacing the historical engineering record maintained by the Engineering Journal.

---

## Separation of Responsibilities

Governance responsibilities are divided between the Git repository, governed handbook records, and the Future Roadmap.

| Record | Responsibility |
|---------|----------------|
| Git Repository | Maintains repository history, engineering progress, repository state, and supporting evidence. |
| Governed Handbook Records | Maintain architecture, subsystem documentation, releases, and engineering governance. |
| Future Roadmap | Records identified engineering work that has not yet been completed. |

This separation preserves completed engineering work, current implementation, and planned engineering activities as independent governed records.

---

## Observable Characteristics

The current roadmap governance model exhibits the following characteristics.

- Repository-derived planning records.
- Evidence-backed roadmap items.
- Centralized planning documentation.
- Separation between planned and completed engineering work.
- Relationships to governed handbook records.
- Independent handbook revision history.

The Future Roadmap documents the observable planning model without reproducing repository history or completed engineering activities.

# Related Documents

The following Portfolio Engineering Handbook documents interact directly with the Future Roadmap.

These documents provide complementary architectural, governance, implementation, release, and engineering information while maintaining clear separation of responsibilities.

| Document | Relationship |
|----------|--------------|
| 00-Handbook-Standards.md | Defines the documentation standards, governance model, roadmap policy, and revision practices followed by the Future Roadmap. |
| 03-Decision-Log.md | Records the Architecture Decision Record repository containing implemented ADRs that provide architectural context for planned engineering work. |
| 07-Release-History.md | Records completed software releases that provide historical context for planned engineering work. |
| 10-Engineering-Journal.md | Records completed engineering activities after roadmap items have been implemented. |
| 09-Developer-Guide.md | Documents engineering practices and maintenance guidance associated with planned engineering work. |
| glossary.md | Provides standardized terminology referenced throughout planned handbook documentation. |

The following repository records provide the primary evidence for this chapter.

| Repository Record | Relationship |
|-------------------|--------------|
| Git Repository | Records the current engineering state from which planned work is identified. |
| Git Commit History | Records completed engineering work and distinguishes it from planned activities. |
| Architecture Decision Records (ADRs) | Record implemented architectural decisions that provide context for planned engineering work. |

The Future Roadmap records identified engineering work without reproducing implementation history, release history, or completed engineering activities maintained elsewhere within the Portfolio Engineering Handbook.

# Revision History

| Version | Date | Changes |
|---------|------|---------|
| 1.1.1 | 2026-12-10 | Removed RW-011 (completed in `09-Developer-Guide.md` 1.1.0). |
| 1.1.0 | 2026-12-10 | Reviewed against v1.7.0. Removed RW-007 (v1.6.1 work released in v1.7.0, `74570dc`). Updated RW-008 evidence. Added RW-009 (ADR template sections), RW-010 (re-review subsystem chapters), RW-011 (document tests and smoke test) and RW-012 (Engineering Journal catch-up). Updated planning state and ADR references to ADR-001 to ADR-005. |
| 1.0.2 | 2026-12-10 | ADR status labels changed from Implemented to Accepted to match the ADR Status values in 00-Handbook-Standards.md. No decision content changed. |
| 1.0.1 | 2026-07-29 | Updated active roadmap items after auditing handbook completion status, removed completed documentation catch-up items from active planning, and recorded v1.6.1 maintenance release preparation as the current active roadmap work. |
| 1.0.0 | 2026-07-24 | Initial implementation of the Future Roadmap documenting identified engineering work, roadmap lifecycle, planning governance, roadmap relationships, and handbook cross-references. |

---

**Document Status:** Reviewed

This chapter has been reviewed against the current Git repository, Architecture Decision Records (ADRs), and governed handbook records maintained within the Portfolio Engineering Handbook.

The Future Roadmap accurately reflects the observable planning state at the time of writing, including identified engineering work, planning status, roadmap relationships, and planning governance.

Architecture Decision Records ADR-001 to ADR-005 are recorded with Accepted status; remaining ADR template work is recorded as RW-009.

The Git repository and governed handbook records remain the authoritative sources for completed engineering work, repository history, architectural decisions, and implementation documentation.

Future revisions to this document should occur only when observable planning evidence changes, including the identification of new engineering work, completion of existing roadmap items, updates to planning status, or changes to relationships between governed handbook records.
