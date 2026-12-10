# Release History

> Records tagged software releases within the portfolio repository.

**Handbook Version:** 1.0.0
**Document Version:** 1.7.0
**Project Version:** 1.7.6
**Status:** Reviewed
**Last Updated:** 2026-12-10

---

# Purpose

The Release History records tagged software releases within the portfolio repository.

The Release History provides a chronological record of released versions together with their associated release commits and observable repository state.

This chapter serves as the governance record for software releases maintained within the Portfolio Engineering Handbook.

This chapter documents:

- Release identifiers.
- Release versions.
- Release commits.
- Release chronology.
- Relationships between releases and governed handbook records.

This chapter does not document:

- Implementation details.
- Architectural decisions.
- Engineering rationale.
- Development observations.
- Engineering principles.

Those responsibilities remain within subsystem chapters, Architecture Decision Records (ADRs), and the Engineering Journal.

# Release History Overview

The Release History provides a centralized index of tagged software releases within the portfolio repository.

Each release records an observable state of the repository at a specific point in its development history. Release information is derived from the Git repository, including tagged releases and their associated release commits.

The Release History does not duplicate implementation details, architectural decisions, or development observations. Instead, it records the existence, chronology, and identifying information of released versions.

---

## Release Repository

The observable release repository is shown below.

```text
Git Repository
       │
       ▼
Tagged Release
       │
       ▼
Release Commit
       │
       ▼
Release History
```

The Release History records tagged releases while the Git repository remains the authoritative source for commit history and repository state.

---

## Release Scope

The Release History records the following observable information for each release.

| Information | Description |
|------------|-------------|
| Version | Tagged release identifier. |
| Release Commit | Commit associated with the tagged release. |
| Release Date | Date recorded by the Git repository. |
| Release Summary | Summary recorded in the tagged release commit. |

The Release History does not reproduce:

- Individual commit history.
- Source code changes.
- Architectural rationale.
- Engineering observations.
- Implementation details.

These remain within the Git repository and the corresponding handbook records.

---

## Current Repository State

At the time of writing, the repository contains tagged software releases together with subsequent development commits that have not yet been recorded as a tagged release.

The observable release history consists of tagged release commits followed by ongoing repository development.

This chapter records tagged releases without documenting unreleased repository changes as formal software releases.

---

## Observable Characteristics

The current Release History exhibits the following characteristics.

- Repository-derived release records.
- Tagged version identification.
- Chronological release ordering.
- Separation between release records and commit history.
- Git repository as the authoritative release source.

# Release Lifecycle

The portfolio repository records software releases through Git tags associated with specific repository commits.

Each tagged release identifies a stable repository state and provides a reference point within the repository history.

The Release History records these tagged releases while the Git repository remains the authoritative source for commit history.

---

## Lifecycle Overview

The observable release lifecycle is shown below.

```text
Repository Development
          │
          ▼
Release Commit
          │
          ▼
Git Tag
          │
          ▼
Release History
```

The Release History records tagged repository states without reproducing the underlying commit history.

---

## Current Lifecycle State

At the time of writing, the repository contains ten tagged software releases.

| Version | Repository State |
|---------|------------------|
| v1.4.0 | Tagged release |
| v1.5.0 | Tagged release |
| v1.6.0 | Tagged release |
| v1.7.0 | Tagged release (tag created on the merge commit of the handbook PR that records it) |
| v1.7.1 | Tagged release (tag created on the merge commit of the release PR that records it) |
| v1.7.2 | Tagged release (tag created on the merge commit of the release PR that records it) |
| v1.7.3 | Tagged release (tag created on the merge commit of the release PR that records it) |
| v1.7.4 | Tagged release (tag created on the merge commit of the release PR that records it) |
| v1.7.5 | Tagged release (tag created on the merge commit of the release PR that records it) |
| v1.7.6 | Tagged release (tag created on the merge commit of the release PR that records it) |

v1.7.0 records the 131 commits and 25 merged pull requests made between v1.6.0 (2026-07-24) and 2026-12-09, which had not previously been recorded as a tagged release.

v1.7.1 records the 16 commits and 8 merged pull requests made after v1.7.0, on 2026-12-10.

v1.7.2 records the 6 commits and 3 merged pull requests made after v1.7.1, on 2026-12-10.

v1.7.3 records the 4 commits and 2 merged pull requests made after v1.7.2, on 2026-12-10.

v1.7.4 records the 4 commits and 2 merged pull requests made after v1.7.3, on 2026-12-10.

v1.7.5 records the 4 commits and 2 merged pull requests made after v1.7.4, on 2026-12-10.

v1.7.6 records the 2 commits and 1 merged pull request made after v1.7.5, on 2026-12-10.

---

## Lifecycle Responsibility

The Git repository maintains:

- Complete commit history.
- Release commits.
- Tagged versions.
- Repository chronology.

The Release History maintains:

- Release identifiers.
- Release ordering.
- Release summaries.
- Relationships to governed handbook records.

This separation maintains a clear distinction between repository history and handbook governance.

---

## Observable Characteristics

The current release lifecycle exhibits the following characteristics.

- Tagged software releases.
- Chronological release ordering.
- Repository-derived release records.
- Separation between commit history and release history.
- Git repository as the authoritative release source.

# Release Index

The Release Index records every tagged software release currently maintained within the portfolio repository.

Each entry identifies the tagged release together with its associated release commit and observable repository state.

The Release Index does not reproduce commit history or implementation details. The Git repository remains the authoritative source for repository history.

---

## Tagged Releases

| Version | Release Commit | Repository State | Release Summary |
|---------|----------------|------------------|-----------------|
| v1.4.0 | `04d9b10` | Tagged Release | Structured data and SEO enhancements |
| v1.5.0 | `ea9a3de` | Tagged Release | Reading experience and case study enhancements |
| v1.6.0 | `980fd23` | Tagged Release | Completed Portfolio Engineering Handbook, with document status blocks across chapters |
| v1.7.0 | `125df13` | Tagged Release | Redesign, contact form with rate limiting, blog and TIL, further case studies, CV downloads, experience page and Open Graph images |
| v1.7.1 | `25697af` | Tagged Release | Open Graph images and titles on static pages; handbook reviewed against v1.7.0 |
| v1.7.2 | `e43a8f5` | Tagged Release | Site moved to the kevinkirui.engineer domain |
| v1.7.3 | `a9466ba` | Tagged Release | HealthTech CV PDF and Word files rebuilt with the new domain |
| v1.7.4 | `bbdf556` | Tagged Release | Six TIL notes on medical engineering, healthcare AI and backend work |
| v1.7.5 | `93fd93c` | Tagged Release | Homepage hero and About paragraph rewritten in plain language |
| v1.7.6 | Merge commit of the v1.7.6 release PR | Tagged Release | About page rewritten in plain language, with hospital training placed second |

The current repository contains ten tagged software releases.

Each release is represented by a release commit associated with a Git tag. The v1.7.6 release commit is the merge commit of the pull request that adds this entry, because a commit cannot contain its own hash. The v1.7.0 to v1.7.5 release commits, `125df13`, `25697af`, `e43a8f5`, `a9466ba`, `bbdf556` and `93fd93c`, were recorded the same way.

## v1.7.0 Release Scope

v1.7.0 covers 131 commits and 25 merged pull requests (#1 to #25; #3 was merged by rebase, the rest through merge commits) from 2026-07-24 to 2026-12-09.

| Area | Changes | Evidence |
|------|---------|----------|
| Design | Pastel redesign: design tokens, pill navigation, centred hero, headshot; restyled case study, /work and /contact pages | PR #2, PR #3, PR #17, PR #18 |
| Contact | Working contact form through Resend; IP rate limiting with Upstash; Preview dry-run and smoke tests | `d52feb7`, `940865f`, PR #6; ADR-004 |
| Content | Technical blog; TIL section with flow diagrams and figures | `c9dbe87`, PR #9 to PR #13; ADR-005 |
| Case studies | Further case studies, case summaries and live badges; Clinical Workflow Signal Audit rebuild; Kenya dashboard speed fix | PR #5, PR #15, PR #19, PR #25 |
| Pages | About certificates, CV downloads in four formats, Experience page | PR #4, PR #7, PR #22, PR #23 |
| SEO | Generated Open Graph images for case study and blog pages | PR #15 |
| Maintenance | npm audit fixes | PR #8 |

Verification on 2026-12-10: `npm test` passed 86 of 86 tests; `npm run build` succeeded with every page Static or SSG and `/api/contact` the only Dynamic route.

## v1.7.1 Release Scope

v1.7.1 covers 16 commits and 8 merged pull requests (#27 to #34, all merged through merge commits) made after v1.7.0 on 2026-12-10. One pull request changes the application; the other seven change the handbook.

| Area | Changes | Evidence |
|------|---------|----------|
| SEO | `/about`, `/experience`, `/contact` and `/work` publish an Open Graph image. Those pages and `/blog` publish their own Twitter title, and `/blog` its own `og:url`. All six static pages build this metadata with `socialMetadata()` in `lib/page-metadata.ts`. | PR #33 |
| Tests | `tests/page-metadata.test.ts` checks the image, URL and Twitter title on each page. The suite has 8 files and 99 tests. | PR #33 |
| Handbook | ADR status recorded as Accepted with Evidence sections; ADR template sections completed for ADR-001 to ADR-005; Engineering Journal entries 29 to 51; tests, Preview smoke test and release checklist documented in the Developer Guide; subsystem chapters reviewed against v1.7.0. Completes roadmap items RW-008 to RW-012. | PR #27 to PR #32, PR #34 |

Verification on 2026-12-10, following the Release Checklist in 09-Developer-Guide.md: `npm test` passed 99 of 99 tests; `npm run lint`, `npx tsc --noEmit` and `npm audit --omit=dev` (0 vulnerabilities) passed; `npm run build` succeeded with every page Static or SSG and `/api/contact` the only Dynamic route.

## v1.7.2 Release Scope

v1.7.2 covers 6 commits and 3 merged pull requests (#36 to #38, all merged through merge commits) made after v1.7.1 on 2026-12-10. One pull request changes the application; the other two change the handbook.

| Area | Changes | Evidence |
|------|---------|----------|
| Domain | `site.url` in `data/site.ts` is `https://kevinkirui.engineer`. It sets `metadataBase`, so canonical tags, Open Graph URLs and images, the sitemap and robots.txt all use the new domain. The README and the HealthTech CV text files link to it. | PR #37 |
| Handbook | Engineering Journal entries 57 to 59, covering the v1.7.1 tag, PR #36 and the domain move. | PR #36, PR #38 |

Verification on 2026-12-10, following the Release Checklist in 09-Developer-Guide.md: `npm test` passed 99 of 99 tests; `npm run lint`, `npx tsc --noEmit` and `npm audit --omit=dev` (0 vulnerabilities) passed; `npm run build` succeeded with every page Static or SSG and `/api/contact` the only Dynamic route.

## v1.7.3 Release Scope

v1.7.3 covers 4 commits and 2 merged pull requests (#40 and #41, both merged through merge commits) made after v1.7.2 on 2026-12-10. One pull request changes the published CV files and their build script; the other changes the handbook.

| Area | Changes | Evidence |
|------|---------|----------|
| CV | `Kevin-Kirui-HealthTech-CV.docx`, `Kevin-Kirui-HealthTech-CV.pdf` and `kevin-kirui-cv.pdf` rebuilt with kevinkirui.engineer. `scripts/cv/build_cvs.py` breaks a contact line over 110 characters at a ` \| ` separator, so Word no longer splits the GitHub address at its hyphen. Completes RW-013. | PR #41 |
| Handbook | Engineering Journal entries 60 and 61, covering PR #38 and the v1.7.2 tag. Future Roadmap reviewed against v1.7.2, adding RW-013. | PR #40 |

Verification on 2026-12-10, following the Release Checklist in 09-Developer-Guide.md: `npm test` passed 99 of 99 tests; `npm run lint`, `npx tsc --noEmit` and `npm audit --omit=dev` (0 vulnerabilities) passed; `npm run build` succeeded with every page Static or SSG and `/api/contact` the only Dynamic route.

## v1.7.4 Release Scope

v1.7.4 covers 4 commits and 2 merged pull requests (#43 and #44, both merged through merge commits) made after v1.7.3 on 2026-12-10. One pull request adds content; the other changes the handbook.

| Area | Changes | Evidence |
|------|---------|----------|
| Content | Six TIL notes in `content/til/`: equipment faults as an information problem, alarms versus clinical action, maintenance history as operational data, dashboards and missing information, cancellation propagation, and synthetic data versus clinical readiness. `/til` lists seven notes. | PR #44 |
| Handbook | Engineering Journal entries 62 to 64, covering PRs #40 and #41 and the v1.7.3 tag. Future Roadmap reviewed against v1.7.3, with no new items. | PR #43 |

Verification on 2026-12-10, following the Release Checklist in 09-Developer-Guide.md: `npm test` passed 99 of 99 tests; `npm run lint`, `npx tsc --noEmit` and `npm audit --omit=dev` (0 vulnerabilities) passed; `npm run build` succeeded with every page Static or SSG and `/api/contact` the only Dynamic route.

## v1.7.5 Release Scope

v1.7.5 covers 4 commits and 2 merged pull requests (#46 and #47, both merged through merge commits) made after v1.7.4 on 2026-12-10. One pull request changes site copy; the other changes the handbook.

| Area | Changes | Evidence |
|------|---------|----------|
| Content | The homepage hero tagline, result line and background line in `data/home.ts`, and the Signal Audit and Kenya dashboard paragraph in `app/about/page.tsx`, rewritten for readers without a technical background. The result line now says the 500 ICU events are simulated. | PR #47 |
| Handbook | Engineering Journal entries 65 to 67, covering PRs #43 and #44 and the v1.7.4 tag. Future Roadmap reviewed against v1.7.4, with no new items. | PR #46 |

Verification on 2026-12-10, following the Release Checklist in 09-Developer-Guide.md: `npm test` passed 99 of 99 tests; `npm run lint`, `npx tsc --noEmit` and `npm audit --omit=dev` (0 vulnerabilities) passed; `npm run build` succeeded with every page Static or SSG and `/api/contact` the only Dynamic route.

## v1.7.6 Release Scope

v1.7.6 covers 2 commits and 1 merged pull request (#49, merged through a merge commit) made after v1.7.5 on 2026-12-10. It changes site copy only.

| Area | Changes | Evidence |
|------|---------|----------|
| Content | The About page subtitle, opening paragraph, Maintenance Triage sentence, training paragraph and hiring paragraph in `app/about/page.tsx` rewritten for readers without a technical background. The hiring paragraph now names hospitals in Kenya as well as health-tech startups. The biomedical engineering training paragraph moves from fourth to second. | PR #49 |

Verification on 2026-12-10, following the Release Checklist in 09-Developer-Guide.md: `npm test` passed 99 tests in 8 files, `npm run lint` and `npx tsc --noEmit` reported no errors, `npm audit --omit=dev` found 0 vulnerabilities, and `npm run build` generated 28 static pages.

---

## Repository Development

The current repository contains development commits that occur after the latest tagged release.

These commits represent ongoing repository development and are not currently recorded as tagged software releases.

The Release History records only tagged releases while preserving the complete repository chronology maintained by Git.

---

## Repository Characteristics

The current release repository exhibits the following observable characteristics.

- Tagged software releases.
- Unique semantic version identifiers.
- Dedicated release commits.
- Chronological release ordering.
- Ongoing repository development following the latest tagged release.
- Git repository as the authoritative release record.

---

## Relationship to Repository History

Tagged releases identify significant repository states within the complete commit history.

The Release History records these repository states while the Git repository maintains:

- Complete commit chronology.
- Individual development commits.
- Branch history.
- Tag associations.

This separation preserves a clear distinction between repository history and handbook release governance.

# Release Governance

The Release History records the governance of tagged software releases within the Portfolio Engineering Handbook.

Each release is represented by a Git tag associated with a specific repository commit.

The Release History provides a centralized index of these tagged releases while the Git repository remains the authoritative source for repository history.

---

## Governance Overview

The observable governance model is shown below.

```text
Repository Development
          │
          ▼
Release Commit
          │
          ▼
Git Tag
          │
          ▼
Release History
          │
          ▼
Portfolio Engineering Handbook
```

The Release History records governed release information without duplicating repository history.

The steps for preparing, verifying, and tagging a release are in the Release Checklist in **09-Developer-Guide.md**.

---

## Governed Release Records

Each tagged software release is governed through information maintained by the Git repository.

The current Release History records the following information for each tagged release.

- Release version.
- Release commit.
- Repository state.
- Release summary.

The Git repository maintains the complete history associated with each release.

---

## Repository Governance

The Git repository maintains:

- Complete commit history.
- Tagged releases.
- Branch history.
- Repository chronology.

The Release History maintains:

- Release identifiers.
- Release ordering.
- Release summaries.
- Relationships to governed handbook records.

This separation maintains a clear distinction between repository history and handbook governance.

---

## Release Relationships

Tagged releases identify observable repository states.

Development commits occurring after the latest tagged release remain part of the repository history until recorded by a subsequent tagged release.

The Release History records tagged releases without classifying unreleased development as software releases.

---

## Separation of Responsibilities

Governance responsibilities are divided between the Git repository and the Release History.

| Record | Responsibility |
|---------|----------------|
| Git Repository | Maintains commit history, tagged releases, branch history, and repository chronology. |
| Release History | Records release identifiers, release ordering, release summaries, and handbook relationships. |

This separation preserves the Git repository as the authoritative source for repository history while the Release History serves as the governed handbook record for released versions.

---

## Observable Characteristics

The current release governance model exhibits the following characteristics.

- Git-governed release records.
- Tagged software releases.
- Repository-derived release information.
- Centralized handbook release index.
- Separation between repository history and release governance.
- Independent handbook revision history.

The Release History documents the observable governance model without reproducing the underlying repository history.

# Related Documents

The following Portfolio Engineering Handbook documents interact directly with the Release History.

These documents provide complementary governance and implementation information while maintaining clear separation of responsibilities.

| Document | Relationship |
|----------|--------------|
| 00-Handbook-Standards.md | Defines the documentation standards, governance model, and revision practices followed by the Release History. |
| 02-Architecture.md | Documents the architectural baseline associated with repository releases. |
| 03-Decision-Log.md | Records the Architecture Decision Record repository governing architectural changes introduced throughout repository development. |
| 04-Case-Study-System.md | Documents the Case Study subsystem whose implementation evolves across repository releases. |
| 05-SEO-System.md | Documents the SEO subsystem whose implementation evolves across repository releases. |
| 06-Reading-Experience.md | Documents the Reading Experience subsystem whose implementation evolves across repository releases. |

The following repository records provide the primary evidence for this chapter.

| Repository Record | Relationship |
|-------------------|--------------|
| Git Commit History | Records the complete repository development history from which release commits are identified. |
| Git Tags | Identify tagged software releases recorded by the Release History. |

The Release History records tagged software releases without reproducing repository history maintained by Git.

# Revision History

| Version | Date | Changes |
|---------|------|---------|
| 1.7.0 | 2026-12-10 | Added the v1.7.6 release with its scope and verification. Recorded `93fd93c` as the v1.7.5 release commit now that the tag exists. Updated the release count. |
| 1.6.0 | 2026-12-10 | Added the v1.7.5 release with its scope and verification. Recorded `bbdf556` as the v1.7.4 release commit now that the tag exists. Updated the release count. |
| 1.5.0 | 2026-12-10 | Added the v1.7.4 release with its scope and verification. Recorded `a9466ba` as the v1.7.3 release commit now that the tag exists. Updated the release count. |
| 1.4.0 | 2026-12-10 | Added the v1.7.3 release with its scope and verification. Recorded `e43a8f5` as the v1.7.2 release commit now that the tag exists. Updated the release count. |
| 1.3.0 | 2026-12-10 | Added the v1.7.2 release with its scope and verification. Recorded `25697af` as the v1.7.1 release commit now that the tag exists. Updated the release count. |
| 1.2.0 | 2026-12-10 | Added the v1.7.1 release with its scope and verification. Recorded `125df13` as the v1.7.0 release commit now that the tag exists. Updated the release count. |
| 1.1.1 | 2026-12-10 | Linked the Release Checklist in 09-Developer-Guide.md from Governance Overview. |
| 1.1.0 | 2026-12-10 | Added the missing v1.6.0 entry and the v1.7.0 release with its scope and verification; updated the release count. |
| 1.0.0 | 2026-07-24 | Initial implementation of the Release History documenting the tagged release repository, release lifecycle, release index, release governance, and handbook relationships. |

---

**Document Status:** Reviewed

This chapter has been reviewed against the current Git repository and the tagged software releases maintained within the portfolio project.

The Release History accurately reflects the observable repository state at the time of writing, including tagged releases, release commits, repository chronology, and release governance.

The Git repository remains the authoritative source for commit history, tagged releases, branch history, and repository chronology.

Future revisions to this document should occur only when the repository release history changes, including the creation of new tagged releases, updates to release information, or changes to the governed relationships documented within this chapter.
