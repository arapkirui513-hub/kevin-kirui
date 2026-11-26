# Kevin Kirui

**Healthcare Workflow & AI Systems Specialist**

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![React](https://img.shields.io/badge/React-19-61DAFB)
![License](https://img.shields.io/badge/License-MIT-green)

I build systems that turn fragmented healthcare data, clinical workflows, and operational records into structured tools that help teams understand where gaps exist and what should happen next.

---

## Overview

This repository contains the source code for my portfolio website together with the engineering documentation behind it.

It showcases healthcare software projects, technical case studies, and the engineering decisions behind their implementation. Rather than presenting finished applications alone, it explains how each system was designed, implemented, evaluated, and improved over time.

---

## Featured Projects

### Clinical Workflow Signal Audit

Models how clinical signals move through ICU workflows using synthetic patient data.

The project measures the time between patient deterioration signals and clinical actions to identify escalation delays, missing documentation, and workflow bottlenecks.

**Highlights**

- Signal-to-action latency analysis
- Escalation pathway modelling
- Workflow bottleneck identification
- Synthetic ICU dataset

**Case Study**

https://kevin-kirui.vercel.app/work/clinical-workflow-signal-audit

---

### Kenya Health Facilities Dashboard

Transforms fragmented Kenyan health facility data into county-level planning insights through interactive analytics and population-adjusted access metrics.

Built to turn fragmented facility registry data into operational insights for health planning.

**Highlights**

- 10,483 health facilities analysed
- County comparison dashboard
- Population-adjusted access metrics
- Public REST API with Swagger documentation

**Links**

Portfolio Case Study:
https://kevin-kirui.vercel.app/work/kenya-health-dashboard

Live Dashboard:
https://kenya-health-dashboard.vercel.app/

API Documentation:
https://kenya-health-dashboard-api.onrender.com/docs

---

### Remote HealthAI Role Matcher

Collects, structures, and ranks remote healthcare AI opportunities using a reproducible evaluation workflow.

The scoring workflow reduced an initial collection of 385 opportunities to a shortlist of 10 roles for detailed review.

**Highlights**

- 385 roles collected
- 10 shortlisted opportunities
- Structured evaluation framework
- AI-assisted role analysis

**Case Study**

https://kevin-kirui.vercel.app/work/remote-healthai-role-matcher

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
- Framer Motion

### Content
- MDX
- next-mdx-remote
- @mdx-js/react
- gray-matter

### SEO
- Next.js Metadata API
- JSON-LD
- Open Graph
- Schema.org

### Deployment
- Vercel

---

## Repository Highlights

- Three healthcare software case studies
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
content/        MDX case studies and published content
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

https://kevin-kirui.vercel.app

**LinkedIn**

https://www.linkedin.com/in/kevin-kirui-ba9593275/

**GitHub**

https://github.com/arapkirui513-hub

**Email**

kiruikevin388@gmail.com

---