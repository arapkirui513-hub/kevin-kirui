# Kevin Kirui

**Healthcare AI Product Systems Specialist**

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![React](https://img.shields.io/badge/React-19-61DAFB)
[![CI](https://github.com/arapkirui513-hub/kevin-kirui/actions/workflows/ci.yml/badge.svg)](https://github.com/arapkirui513-hub/kevin-kirui/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

I build systems that turn fragmented healthcare data, clinical workflows, and operational records into structured tools that help teams understand where gaps exist and what should happen next.

---

## Overview

This repository contains the source code for my portfolio website together with the engineering documentation behind it.

It showcases healthcare software projects, technical case studies, and the engineering decisions behind their implementation. Rather than presenting finished applications alone, it explains how each system was designed, implemented, evaluated, and improved over time.

---

## Featured Projects

The same four projects, in the same order, as on the site's home page.

### Clinical Workflow Signal Audit

Models how clinical signals move through ICU workflows using synthetic data, from signal generation to detection, acknowledgement and action.

**Highlights**

- 500 synthetic ICU workflow events
- 36-minute median signal-to-action time
- 35.8% SLA compliance (101 of 282 events with a response target), 181 breaches
- Every metric regenerated from the repository

**Links**

Case Study:
https://kevinkirui.engineer/work/clinical-workflow-signal-audit

Earlier prototype (Lovable), with illustrative values:
https://icu-signal-to-action.lovable.app

---

### Kenya Health Facilities Dashboard

A county-level planning tool built on 10,483 health facility records from Kenya's public facility data, combined with county population statistics and KDHS 2022 indicators.

**Highlights**

- County comparison and population-adjusted access analysis
- Planning Priority Index and Health Need Index
- Public REST API with documented endpoints
- Mobile PageSpeed raised from 56 to 95; dashboard JavaScript reduced from about 435 kB to 48 kB

**Links**

Case Study:
https://kevinkirui.engineer/work/kenya-health-dashboard

Live Dashboard:
https://kenya-health-dashboard.vercel.app/

API Documentation:
https://kenya-health-dashboard-api.onrender.com/docs

---

### Biomedical Maintenance Triage

A bounded LLM workflow that classifies biomedical equipment maintenance reports into structured routing decisions: equipment type, issue type, urgency, assigned team, confidence and reason. Built as a FlyRank internship assignment.

**Highlights**

- 8 of 8 evaluation cases matched on every checked field
- 15 of 15 reliability regression tests passing
- One repair attempt, then quarantine, for invalid model output
- Prototype, not deployed

**Case Study**

https://kevinkirui.engineer/work/maintenance-triage

---

### AI Image Understanding and Content Matching Engine

Recommends images for healthcare equipment content using vision metadata, embeddings, cosine-similarity retrieval and a validation guard, with human review of every accepted suggestion. Built as a FlyRank capstone project.

**Highlights**

- 60% retrieval Precision@10 across 12 posts and 120 candidates
- 66.67% guarded precision on accepted suggestions
- 89 of 89 tests passing
- Patient-monitor matching remains weak at 28.57%

**Case Study**

https://kevinkirui.engineer/work/ai-image-content-matching

---

## More Case Studies

### Biomedical Maintenance Reporting Pipeline

Turns 200 synthetic maintenance records into an A4 PDF report, then runs the pipeline as Inngest background jobs with 202 Accepted, retries, idempotency and a concurrency limit of 2.

https://kevinkirui.engineer/work/maintenance-reporting-pipeline

### Remote HealthAI Role Matcher

Collects remote healthcare AI roles from six job sources, classifies and scores them with deterministic rules, and delivers prioritised outputs as CSV files and Google Sheets tabs.

https://kevinkirui.engineer/work/remote-healthai-role-matcher

---

## Writing

- Technical blog: https://kevinkirui.engineer/blog
- Today I Learned notes: https://kevinkirui.engineer/til

---

## Engineering Documentation

Alongside the application, this repository includes a Portfolio Engineering Handbook documenting the engineering practices behind the project.

| Document | Purpose |
|----------|---------|
| Handbook Standards | Documentation governance and standards |
| Engineering Principles | Engineering practices supported by repository evidence |
| Architecture | Application structure and component relationships |
| Decision Log | Architecture Decision Records (ADRs) |
| Case Study System | MDX publishing pipeline |
| SEO System | Metadata and structured data architecture |
| Reading Experience | Navigation and long-form reading features |
| Release History | Repository release history |
| Future Roadmap | Planned engineering work |
| Developer Guide | Development workflow and maintenance |
| Engineering Journal | Git-backed engineering history |
| Glossary | Shared engineering terminology |

📘 **Browse the handbook**

https://github.com/arapkirui513-hub/kevin-kirui/tree/main/docs

---

## Technology

### Application
- Next.js
- React
- TypeScript
- Tailwind CSS

### Content
- MDX
- next-mdx-remote
- @mdx-js/react
- gray-matter
- Zod (frontmatter validation)

### SEO
- Next.js Metadata API
- JSON-LD
- Open Graph, with generated images from `next/og`
- Schema.org

### Testing
- Vitest

### Deployment
- Vercel

---

## Repository Highlights

- Six case studies, a technical blog and Today I Learned notes
- Twelve-document engineering handbook
- Architecture Decision Records (ADRs)
- Git-traceable engineering journal
- MDX publishing workflow
- Static Next.js application

---

## Repository Structure

```text
app/            Application routes, layouts, and page components
components/     Reusable React components organized by domain
content/        MDX case studies, blog posts and TIL notes
data/           Site configuration and shared metadata
docs/           Portfolio Engineering Handbook and ADRs
lib/            Utilities and application logic
public/         Static assets and images
styles/         Global styles, design tokens, and MDX typography
types/          Shared TypeScript type definitions
```

---

## Running Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

To enable the contact form, set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`,
`UPSTASH_REDIS_REST_URL`, and `UPSTASH_REDIS_REST_TOKEN` in `.env.local`.
Contact submissions are limited to five per IP per hour.

---

## Engineering Approach

I build software with an emphasis on maintainability, clear documentation, and engineering decisions supported by repository evidence.

Each project is supported by technical documentation that records architectural decisions, implementation trade-offs, and development history so future changes are informed by documented reasoning rather than memory.

---

## Contact

**Portfolio**

https://kevinkirui.engineer

**LinkedIn**

https://www.linkedin.com/in/kevin-kirui-ba9593275/

**GitHub**

https://github.com/arapkirui513-hub

**Email**

kiruikevin388@gmail.com

---