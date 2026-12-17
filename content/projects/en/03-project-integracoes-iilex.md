---
slug: "integracoes-iilex"
title: "Automated filing of lawsuits in a legal management system"
summary: "NestJS integration that takes the fields an AI extracts from each initial petition and registers the case, parties, lawyers, claims, schedule, and history in the Iilex legal management system, with a BullMQ orchestrator for pending items."
coverImage: ""
coverAlt: ""
projectType: "Backend integration"
outcome: "Removed the legal team's daily manual data entry into Iilex and made every registration traceable through structured logs, with personal data masked and encrypted audit logs."
role: "API and orchestrator development, refactoring legacy code into Clean Architecture, Oracle to PostgreSQL migration, and logging and test structure"
stack: ["NestJS", "TypeScript", "TypeORM", "PostgreSQL", "Oracle", "BullMQ", "Redis", "Jest", "Docker"]
context: "The legal team of a financial group received, every day, summons and petitions naming group companies as parties, and each one had to be read and registered by hand in Iilex."
challenge: "Automate a registration process full of business rules (the group's fixed defendants, state or labor courts, employee or third party, linked cases) without creating duplicates and without leaking personal data into logs."
links:
  - kind: repository
    label: "Project repository"
    href: "https://github.com/eedumarquess/integracoes-iilex"
---

This project automates the path from a lawsuit arriving to its registration in the legal management system. Cases are captured, an AI extracts the main fields from the initial petition, and the API performs the full registration in Iilex: case, parties, lawyers, claims, schedule, history, and the petition PDF.

> This is a real work project, published in anonymized form. The client appears as "Acme", group companies as "Empresa Alfa/Beta/Gama", and all case and personal data in the repository is fictitious.

## Context

Manual registration was slow and error-prone, and each case had details that changed what had to be filled in. A group company as defendant needs different handling than any other defendant. Labor cases follow another flow. Linked cases must point to their originating case. Getting any of these wrong meant rework in the legal system.

## Process

The solution has two parts:

- **`iilex-api`**: a NestJS API that validates the extracted document, applies the registration rules, and talks to Iilex over HTTP. Modules follow the domain: main flow, party registration, summons, linked cases, schedule, and Iilex operations.
- **`iilex-orchestrator`**: a microservice with BullMQ queues on Redis that polls pending summons and linked cases and triggers processing in the API.

In the API, the legacy code was refactored module by module into Clean Architecture (`domain`, `application`, `infrastructure`, `modules`), with ports and adapters isolating Iilex, the database, and the file system. Each refactoring step got a documented change request. As a result, rules such as identifying fixed defendants by keyword (normalizing accents and spacing) and classifying employee versus third party became pure classes, tested without infrastructure.

Other design points:

- a per-case lock, so a document that arrives twice is not registered twice
- database migration from Oracle to PostgreSQL through TypeORM, with Docker to run both locally
- structured logs with a per-request correlation id, persisted to a database
- CPF, CNPJ, email, and phone sanitization before anything is logged, plus encrypted audit logs, with Brazil's LGPD in mind
- 50 suites and 224 Jest tests, with CI on GitHub Actions (lint, tests, and build)

## Result

Registration that used to be typed by hand is now done by the integration, and each case leaves a queryable trail: a case number can be followed through the logs from intake to the Iilex response. The refactoring made the legacy code testable and prepared the database switch without rewriting the business rules.
