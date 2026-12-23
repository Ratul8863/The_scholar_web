# The Scholar — Engineering Specification Pack
**Version 2.2 · 21 December 2026 · Approved as the engineering baseline on 21 December 2026**

The Scholar is a content-driven global education and opportunity discovery platform initially serving Bangladesh. This pack transforms the original 30-section brief and Claude's v1 design into a coherent engineering specification for phased Next.js development.

## Start here
1. Read [00 Master Decisions](docs/00_MASTER_SYSTEM_DESIGN.md).
2. Approve blocking decisions in that document; the original brief is retained in sources.
3. Review the SRS, business rules, architecture, database, API, routes and security before scaffolding.
4. Use [13 Cursor implementation guide](docs/13_CURSOR_IMPLEMENTATION_GUIDE.md) and implement one phase at a time.
5. Record actual evidence in [14 Progress tracker](docs/14_IMPLEMENTATION_PROGRESS.md).
6. Review the [v2.2 changelog](docs/17_CHANGELOG_V2_2.md), [v2.2 readiness report](docs/18_READINESS_REPORT_V2_2.md) and [Phase 00 approval report](docs/19_PHASE_00_APPROVAL_REPORT.md).

| Document | Purpose |
|---|---|
| [00](docs/00_MASTER_SYSTEM_DESIGN.md) | Scope, decisions, assumptions, approval |
| [01](docs/01_SRS.md) | Functional and non-functional requirements |
| [02](docs/02_BUSINESS_RULES.md) | Invariants and lifecycle rules |
| [03](docs/03_SOFTWARE_ARCHITECTURE.md) | Modular architecture, dependencies, request flow |
| [04](docs/04_DATABASE_ARCHITECTURE.md) | Collections, fields, relations, indexes, integrity |
| [05](docs/05_API_CONTRACTS.md) | Endpoints, payloads, errors, admin commands |
| [06](docs/06_PAGES_CONTENT_ROUTES.md) | Public pages, homepage, admin IA, UX, metadata |
| [07](docs/07_RBAC_AND_WORKFLOWS.md) | Permission matrix, workflow and staff onboarding |
| [08](docs/08_SECURITY_ARCHITECTURE.md) | Threats, auth, rate limits, coupons and storage |
| [09](docs/09_RENDERING_PERFORMANCE.md) | SSR/CSR/SSG, caching, search and measurable budgets |
| [10](docs/10_TESTING_ACCEPTANCE.md) | Requirements traceability and tests |
| [11](docs/11_DEPLOYMENT_OPERATIONS.md) | Infrastructure, environments, backup, launch |
| [12](docs/12_ROADMAP.md) | Sequenced implementation gates |
| [13](docs/13_CURSOR_IMPLEMENTATION_GUIDE.md) | Copy-paste engineering agent instructions |
| [14](docs/14_IMPLEMENTATION_PROGRESS.md) | Evidence-based progress checklist |
| [15](docs/15_REFERENCES.md) | Sources and official technical references |
| [16](docs/16_CHANGELOG_V2_1.md) | v2.0 to v2.1 changes and blockers recorded at that revision |
| [17](docs/17_CHANGELOG_V2_2.md) | v2.1 to v2.2 targeted changes and remaining blockers |
| [18](docs/18_READINESS_REPORT_V2_2.md) | Cross-document consistency audit and phase readiness |
| [19](docs/19_PHASE_00_APPROVAL_REPORT.md) | Phase 00 architecture review, decision dependencies and recorded approval |
| [20](docs/20_PHASE_01_IMPLEMENTATION_REPORT.md) | Phase 01 foundation implementation report |
| [21](docs/21_PHASE_02_PLANNING_REPORT.md) | Phase 02 planning report for D03, D04 and the design system |
| [22](docs/22_PHASE_02_IMPLEMENTATION_REPORT.md) | Phase 02 implementation report; awaiting owner review |
| [23](docs/23_DESIGN_SYSTEM.md) | Design system reference: brand assets, tokens, typography, accessibility and taxonomy |
| [24](docs/24_COMPONENT_INVENTORY.md) | Reusable component inventory |
| [25](docs/25_PHASE_02A_REFINEMENT_REPORT.md) | Phase 02A refinement report, final verification and evidence; awaiting owner review |

## Status
The specification baseline is approved. Phase 01 was approved by the project owner on 21 December 2026, subject to its documented limitations. Phase 01 and Phase 02 status is recorded in [14](docs/14_IMPLEMENTATION_PROGRESS.md). Phase 02 is implemented and awaiting owner review. Phase 02A, the visual refinement of Phase 02, is implemented and awaiting owner review together with Phase 02. Phase 02 is not marked complete. Phase 03 has not started. Product acceptance tests T01–T52 are NOT_RUN, and decisions D05–D20 remain pending. There is no deployed infrastructure, security certification or measured benchmark. All proposed budgets and service selections must be validated in the target environment. The supplied original logo is in `public/brand/logo.ai`. Official contact information and social links have not been supplied. Use client-supplied assets, not fabricated material.

The design-system preview is available at `/design-system` when `ENVIRONMENT` is `development` or `test`. It uses synthetic fixtures. In staging and production, `/design-system` returns HTTP 404 and the not-found page.

# The_scholar_web
