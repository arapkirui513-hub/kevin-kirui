# Kevin Kirui

**Healthcare Workflow and AI Systems Designer**

Nairobi, Kenya | +254 111 803 677 | kiruikevin91@gmail.com | kevinkirui.engineer | github.com/arapkirui513-hub | linkedin.com/in/kevin-kirui-ba9593275

## Profile

Biomedical Engineering graduate (KMTC, 2026) and former Backend AI Engineering intern at FlyRank AI. Trained across three Kenyan referral hospitals on supervised clinical placements; builds SQL/dbt data pipelines, HL7 FHIR R4 interoperability tools, and bounded AI workflows in Python, FastAPI, Node.js, and PostgreSQL.

## Experience

### Backend AI Engineering Intern
FlyRank AI (remote; Credential ID: FR-D11-6E49A-BC453) | Jul 2026 - Sep 2026

- Built an image understanding and content matching pipeline (Node.js, PostgreSQL, Gemini) covering structured metadata, embeddings, retrieval evaluation, and validation guards; raised precision from 60% P@10 to 66.7% guarded precision across 12 posts and 120 candidates (89/89 tests passing), documenting 28.6% precision on patient monitors as an open limitation.
- Built Maintenance Triage, a bounded LLM workflow routing biomedical equipment fault reports into structured team assignments (8/8 evaluation cases matched, 15/15 reliability tests passing; prototype, not deployed).
- Completed an embeddable lead-capture widget capstone with tenant isolation, rate limiting, and provider fallback (33/33 tests passing).

### Biomedical Engineering Trainee (Supervised Clinical Placements)
Kisii Teaching & Referral Hospital (Mar - Apr 2025), Kenyatta National Hospital (Sep - Nov 2022), Tenwek Hospital (Feb - Apr 2022) | 2022 - 2025

- Performed supervised preventive and corrective maintenance and test-record audits across ICU, theatre, and radiology equipment: patient monitors, ventilators, infusion and syringe pumps, anaesthesia machines, operating tables, and mobile X-ray / C-arm units.
- Tenwek Hospital: assisted with maternity and surgical ward equipment commissioning and nurse shift-handover refreshers on BP cuff selection and SpO2 sensor cleaning, producing a one-page bedside guide.

## Projects

### Kenya Health Facilities Dashboard
Python, SQL, dbt-duckdb, FastAPI, React

Models 10,483 public Kenyan facilities (KMFL/MFL extract), KNBS 2019 population, and KDHS 2022 county indicators across all 47 counties through a dbt-duckdb staging/intermediate/marts pipeline (65/65 dbt data quality tests, 17/17 backend unittest parity and snapshot checks, consolidated DATA_DICTIONARY.md with numerators, denominators, and temporal caveats) behind a FastAPI REST API.

### Clinical Workflow Signal Audit
Python, FastAPI, HL7 FHIR R4, pytest

Deterministic audit of 500 synthetic ICU workflow events (36.0-min median signal-to-action latency; 101/282 = 35.8% meeting target) with a HAPI-FHIR-validated (4.0.1, 0 errors) app/fhir/ layer (Patient, Observation, Task, Bundle), 4 custom CodeSystems, strict batch exporter (352 exported, 148 timestamp-inconsistent rows audited without coercion), and 57/57 pytest checks. Synthetic data only; not deployed.

### Biomedical Maintenance Triage
Python, FastAPI, Zod

Prototype built during the FlyRank AI internship converting free-text equipment fault reports into controlled routing outputs (equipment type, issue category, urgency, responsible team); not deployed in live hospitals.

## Skills

**Data and analytics:** Python, SQL, dbt, DuckDB, PostgreSQL, Pandas, data validation, data dictionaries, public Kenya health datasets (KMFL/MFL, KNBS 2019, KDHS 2022).

**Backend, standards and CI:** FastAPI, Node.js, REST APIs, HL7 FHIR R4, automated testing (pytest, unittest), Git, GitHub Actions CI, Linux.

**Frontend and clinical domain:** TypeScript, React, Next.js, Tailwind CSS; ICU, theatre, and radiology device workflows; preventive maintenance and record auditing.

## Education and Certifications

### Diploma in Biomedical Engineering (Upgrading)
Kenya Medical Training College (KMTC) | Sep 2023 - Feb 2026 (certificate issued Dec 2026)

### AI Fluency (Certificate)
FlyRank AI Internship (Credential ID: FR-D11-7057A-6B466) | Sep 2026

### AI Fluency: Framework and Foundations (Certificate)
Anthropic Academy | Jul 2026

### Certificate in Medical Engineering
Kenya Medical Training College (KMTC) | Sep 2020 - Feb 2022

### Kenya Certificate of Secondary Education (KCSE)
Kabianga School | 2019
