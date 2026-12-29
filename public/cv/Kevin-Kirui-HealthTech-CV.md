# Kevin Kirui

**Healthcare Workflow and AI Systems Designer**

Nairobi, Kenya | +254 111 803 677 | kiruikevin91@gmail.com | kevinkirui.engineer | github.com/arapkirui513-hub | linkedin.com/in/kevin-kirui-ba9593275

## Profile

Medical Engineering Technology graduate (KMTC Diploma, Dec 2026) and former FlyRank AI Backend AI Engineering intern with supervised clinical training across three Kenyan referral hospitals. Builds backend data pipelines, HL7 FHIR R4 interoperability tools, and bounded AI workflows in Python, FastAPI, Node.js, SQL, and PostgreSQL.

## Skills

**Backend & Data:** Python, SQL, PostgreSQL, FastAPI, Node.js, Express, Pandas, dbt, DuckDB, Redis, S3/RustFS, Docker, Zod.

**Standards, Testing & CI:** HL7 FHIR R4, HAPI-FHIR, pytest, unittest, Vitest, Node test runner, Git, GitHub Actions, Linux.

**Frontend & Clinical Domain:** TypeScript, React, Next.js, Tailwind CSS; ICU, theatre, and radiology workflows.

## Projects

### Kenya Health Facilities Dashboard
Python, SQL, dbt-duckdb, FastAPI, React | kenya-health-dashboard.vercel.app

- Models 10,483 public Kenyan facilities (KMFL/MFL), KNBS 2019, and KDHS 2022 across 47 counties; live app serves static snapshots without API cold starts, with FastAPI kept as a public API (63 CI tests: 24 backend, 39 frontend).

### FHIR Telemetry Pipeline (Simulated)
Python, FastAPI, PostgreSQL, Redis, S3/RustFS, Docker, HL7 FHIR R4 | Simulated / Not Deployed

- Async Claim-Check ingestion pipeline locking synthetic vitals in write-once storage with streaming SHA-256 checks, zero-PHI queues/422s, atomic HL7 FHIR R4 mapping, and a /demo sandbox (92/92 pytest + live Docker Compose CI).

### Clinical Workflow Signal Audit (Simulated)
Python, FastAPI, HL7 FHIR R4, pytest | Simulated / Not Deployed

- Audits 500 synthetic ICU events (36.0-min median latency; 35.8% SLA compliance on 282 targeted events) with a HAPI-FHIR 4.0.1 validated batch exporter (0 errors; 57/57 pytest tests passing in CI).

## Experience

### Backend AI Engineering Intern
FlyRank AI (remote; Credential ID: FR-D11-6E49A-BC453) | Jul 2026 - Sep 2026

- Built a Node.js, Express, PostgreSQL, Zod, and Gemini equipment image-matching engine with mismatch guards: 60.0% retrieval P@10 (72/120 candidates) and 66.7% guarded precision (30/45 accepted) reported separately, documenting 28.6% guarded precision on patient monitors (89/89 CI tests passing).
- Built Maintenance Triage, a Node.js, Express, OpenAI SDK, and Zod prototype routing synthetic biomedical fault reports with timeouts and retries (15/15 CI unit tests passing; 8/8 eval cases matched; not deployed).
- Completed a multi-tenant lead-capture widget capstone in Node.js, Express, PostgreSQL, and Zod with rate limiting and geo fallback (33/33 tests passing).

### Biomedical Engineering Trainee (Supervised Clinical Placements)
Kisii TRH (Mar - Apr 2025), Kenyatta National Hospital (Sep - Nov 2022), Tenwek Hospital (Feb - Apr 2022) | 2022 - 2025

- Performed supervised preventive maintenance, troubleshooting, and logbook checks across ICU, theatre, radiology, and hospital plant equipment (monitors, ventilators, infusion pumps, anaesthesia machines, mobile X-ray/C-arm, autoclaves, electronic/power-supply/motor-control circuits).
- Assisted maternity/surgical ward commissioning at Tenwek Hospital, co-running nurse handover refreshers on BP cuff selection and SpO2 cable care with a one-page visual guide.

## Education & Certifications

### Diploma in Medical Engineering Technology (KNQA Level 6)
Kenya Medical Training College (KMTC) | Awarded Dec 2026

### Certificate in Medical Engineering Technology
Kenya Medical Training College (KMTC) | Awarded Dec 2023

### Kenya Certificate of Secondary Education (KCSE)
Kabianga High School | 2019

**Certifications:** AI Fluency, FlyRank AI Internship (ID: FR-D11-7057A-6B466, Sep 2026); AI Fluency: Framework & Foundations, Anthropic Academy (Jul 2026).
