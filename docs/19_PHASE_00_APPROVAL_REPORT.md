# 19 — Phase 00 final architecture review and approval report

21 December 2026. Baseline reviewed: The Scholar Engineering Pack v2.2, including README, documents 00–18, and both original source documents.

**Approval status:** Approved by the project owner on 21 December 2026. The owner approved The Scholar Engineering Pack v2.2 as the engineering baseline, including the BR-41 search pagination amendment. The owner approved ADR-01 through ADR-15 as the architectural baseline, subject to their documented technical spikes, provider selections, and remaining decision gates. D01 and D02 are approved. D03–D20 remain pending and are deferred to their phase gates. Phase 01 was explicitly authorized on 21 December 2026.

**Implementation status:** Documentation only. No application feature is implemented. All acceptance tests T01–T52 remain NOT_RUN.

## 1. Review result

v2.2 is suitable as the proposed engineering baseline, subject to the decisions and phase gates below. The modular monolith, technology choices and phase sequence remain appropriate. No architecture redesign or additional infrastructure is required.

The search pagination lookahead issue is corrected in the specification by the Phase 00 amendment recorded in [17](17_CHANGELOG_V2_2.md). The correction has not been implemented or tested in application code.

## 2. Validation summary

| Area | Review result | Notes |
|---|---|---|
| Requirements | Consistent with source scope | FR-01–FR-35 and NFR-01–NFR-12 retained. MVP exclusions for visitor accounts, payments, ticketing and LMS are preserved |
| Architecture | Sound proposal | Single Next.js application, modular boundaries, server-side authorization, one MongoDB job queue |
| Database schemas | Consistent, with one permission clarification | Draft/live snapshots, coupon transactions, sealed assets, taxonomy reservations, lease ownership and audit records are defined. Organization and subject management permissions need an explicit RBAC entry; see section 5 |
| API contracts | Consistent after pagination amendment | Public endpoints, admin commands and error codes are identified. The command that lets a reviewer set VERIFIED is not named separately; see section 5 |
| RBAC | Consistent with role policy proposal | Review and publish grants are separate, self-approval is restricted, researchers are limited to created or assigned records. D05 and D20 remain pending |
| Security | Specified controls address reviewed risks | Upload integrity, direct Better Auth endpoint blocking, shared-network limits and job fencing are specified. Runtime behavior is unverified |
| Rendering and caching | Consistent proposal | Public cache excludes session and grant data. Publication freshness targets remain proposed |
| Search pagination | Specification corrected | Lookahead result is withheld from the current page and becomes the first accepted result of the next page |
| Acceptance criteria | Traceable | T01–T52 cover FR-01–FR-35 and NFR-01–NFR-12. None has been executed |
| Source documents | Unchanged | Both files in `sources/` match the copies in v2.0 and v2.1 byte for byte. SHA-256 of `BRIEF-v2.0.md`: `90306AF7B9858F6E5224612BDD0951D621D19FCF266D26905A7B85E851C5D13A`. SHA-256 of `CLAUDE-SRS-v1.0.md`: `3B5A172B45FB5D2DFB3AB4CCBD1A063A581D462B8AEDDC648CBE6F9049ED4B6A`, identical to `Docs and srs/The Scholar SRS and System Design.md` |
| Requirement identifiers | Preserved | Pack identifiers remain FR-01–FR-35, NFR-01–NFR-12, BR-01–BR-43 and T01–T52. Every FR and NFR is referenced by the acceptance tests. The earlier Claude SRS uses its own FR-01–FR-18 numbering; that source file is unchanged, and the pack's brief-to-SRS table maps the original brief sections |
| Source stack differences | Recorded as decisions | The brief recommends Sanity or an equivalent CMS and PostgreSQL or an equivalent relational database. The pack proposes a custom CMS and MongoDB under D01. The Claude SRS uses Mongoose and names Next.js 16.5; D02 proposes the native driver, and package versions are pinned only after the Phase 01 compatibility check |

## 3. Search pagination lookahead

### Issue
Document 09 instructed the search query to continue until the page had the requested number of accepted results **plus one for `hasMore`**. It also placed the next cursor **after the last examined candidate**.

The extra accepted result is examined to determine whether another page exists, and it is not included in the current page. A cursor placed after that examined result starts the next page after it. The accepted lookahead result can therefore be skipped.

### Resolution
BR-41 now defines the following behavior:

1. A page returns at most the requested number of accepted results.
2. One additional accepted result may be examined only to determine `hasMore`. It is not returned on the current page.
3. If that lookahead result exists, `hasMore` is true. The next cursor identifies the position immediately before the lookahead result, and the next page begins with it.
4. Rejected candidates between the last returned result and the lookahead result may be passed over.
5. If candidates are exhausted without another accepted result, `hasMore` is false and `nextCursor` is null.
6. If the refill budget ends first, collected accepted results are returned up to the requested number. If an accepted result was withheld, the cursor points immediately before it. If none was withheld, the cursor points after the last examined candidate. `hasMore` stays true while unexamined candidates or a withheld accepted result remain.

For indexed listings without text search, the extra item used for `hasMore` is excluded from the current page, and the cursor follows the last item returned on that page.

T50 now requires that the lookahead result appears first on the next page, including when rejected candidates precede it and when the refill budget ends early. While data and ordering remain unchanged, every accepted result must appear exactly once across the pages.

Updated documents: 00, 02, 03, 05, 06, 09, 10 and 17.

## 4. Decisions D01–D20 by phase dependency

D01 and D02 are approved. D03–D20 remain pending. “Phase dependency” identifies when the decision is needed and the gate to which a pending decision is deferred.

| ID | Decision | Proposed default | Phase dependency | Current status |
|---|---|---|---|---|
| D01 | CMS and database change from the brief | Custom CMS with MongoDB Atlas and a Next.js full-stack modular monolith | Phase 01, before foundation | Approved on 21 December 2026 |
| D02 | ODM | Official MongoDB Node.js native driver with Zod validation and explicit repository boundaries | Phase 01, before database setup | Approved on 21 December 2026 |
| D03 | Brand, logo, typography, official email, domain and social links | Authorized brand kit; temporary white/navy direction | Phase 02 | Pending owner assets and approval |
| D04 | Language, public taxonomy and initial content | English UI, Bangla-compatible fonts and content; verified records supplied by client | Phase 02 for language and taxonomy; content before publication | Pending owner approval |
| D05 | Role policy | Separate review and publish grants; no self-approval; researchers limited to created or assigned records | Phase 03 | Pending owner approval |
| D06 | Deadline conventions | Closing soon within 14 calendar days; UTC storage and IANA timezone | Phase 04 | Pending owner approval |
| D07 | E-book and campaign semantics | One learning record per e-book; shared campaign code | Phase 06 | Pending owner approval |
| D08 | Download grant and revocation | 30-minute grant; signed URL up to 5 minutes | Phase 06 | Pending owner approval |
| D09 | Advertisements | Approved right rail and inline mobile placements | Phase 09 | Pending owner approval |
| D10 | Privacy, retention, double opt-in and analytics consent | Minimal personal data and proposed retention in 08 | Phase 07 for newsletter and contact behavior; Phase 10 for legal approval | Pending owner and legal approval |
| D11 | Traffic, budget and service objectives | Workload hypothesis in 09 | Phase 01 for planning assumptions; Phase 10 for measured acceptance | Pending owner approval |
| D12 | Provider region, billing, DNS control and backup | Owner-controlled accounts and aligned regions | Phase 01 for development accounts if external services are used; Phase 10 for production | Pending owner decision |
| D13 | Content review freshness | Flag verification older than 30 days | Phase 04 | Pending owner approval |
| D14 | Administrator and staff 2FA | Mandatory for all staff after onboarding | Phase 03 | Pending owner approval |
| D15 | Public removal freshness | Ordinary unpublish visible within 60 seconds | Phase 03 | Pending owner approval |
| D16 | Public legal pages | Approved Privacy and Terms content | Phase 10 | Pending owner approval |
| D17 | PDF malware scanning provider | Not selected | Phase 03, before PDF publication is enabled | Pending provider selection and verification |
| D18 | Per-minute job scheduler | Not selected; Vercel Pro or an approved managed scheduler are candidates | Phase 03, before scheduled jobs must meet their timing target | Pending selection |
| D19 | Better Auth audit atomicity and endpoint-blocking compatibility | Spike in Phase 01; audit fallback in BR-34 | Spike in Phase 01; resolution before Phase 03 exit | Pending verification |
| D20 | Staff for two-person editorial review | At least one author and one other reviewer | Phase 03 | Pending owner approval |

## 5. Blockers, contradictions and specification gaps

### Phase-specific blockers

| Blocker | Blocks | Required resolution |
|---|---|---|
| Owner approval of the Phase 00 baseline | Start of Phase 01 | Resolved: approved on 21 December 2026, with explicit authorization to proceed with Phase 01 |
| D01 and D02 | Phase 01 foundation and database setup | Resolved: approved on 21 December 2026 |
| D03 | Phase 02 design approval | Supply and approve brand assets |
| D04 | Phase 02 language and taxonomy direction | Approve language and initial taxonomy |
| D05, D14, D15, D17, D18, D19 and D20 | Phase 03 exit | Record decisions and complete required verification |
| D06 and D13 | Phase 04 | Approve deadline and freshness conventions |
| D07 and D08 | Phase 06 | Approve coupon and download semantics |
| D10 | Phase 07 behavior and Phase 10 legal release | Approve privacy, consent and retention |
| D09 | Phase 09 | Approve advertisement placements |
| D11, D12 and D16 | Phase 10 production readiness | Approve targets, production ownership and legal content |

D11 and D12 are listed against Phase 01 in document 00. Local foundation work can use isolated development resources. Production accounts, regions and budgets remain required before production.

### Specification gaps to clarify before the affected phase

| ID | Gap | Effect | Phase deadline |
|---|---|---|---|
| GAP-01 | The RBAC matrix lists country and category management, and does not list organization or subject management | FR-33 requires management of organizations and subjects. The permitted role should be stated explicitly, consistent with country and category management by administrators | Before Phase 03 |
| GAP-02 | No admin command is named for a reviewer to set verification status to VERIFIED | BR-32 says only a reviewer sets VERIFIED. A04 records editorial approval or rejection, and A02 reports a verification reset. Neither command is identified as the action that sets VERIFIED. The command and its authorization should be identified in the API contract | Before Phase 04 |
| GAP-03 | BR-42 lists verification-sensitive fields and does not include `subjectIds` | A change to the subjects of a verified scholarship or opportunity does not, under the listed fields, reset verification to NEEDS_REVIEW. Confirm whether subject changes should require reverification | Before Phase 04 |
| GAP-04 | Newly published content can be absent from Atlas Search until the index updates | Canonical revalidation can remove stale candidates. It cannot add a matching record that the search index has not returned. Search freshness depends on index lag and the freshness target in NFR-03 | Verify in Phase 04 and Phase 07 |

These gaps do not require a new architecture or dependency.

### Known design limitations
- A shared coupon cannot prove that a visitor attended a webinar.
- An issued signed download URL can be forwarded until it expires.
- External email delivery is at-least-once unless the provider supports idempotency.
- Different spellings of the same organization are rejected as duplicates when the alternate spelling is stored as an alias. Semantic identity is not inferred automatically.
- Rate-limit numbers are staging hypotheses until load tests run.
- Search and listing API requests retain a limit of 120 requests per minute per IP. This limit is outside the webinar workflow covered by BR-37. Shared campus use of search should be included in staging load observations.
- Document 12 states that Phase 00 produces written approvals for D01–D20 as due. Decisions whose gates fall in later phases may remain explicitly deferred, with their phase recorded. Only the decisions required for the next phase need approval before that phase begins.

## 6. Approved architecture proposals

ADR-01 through ADR-15 were approved by the project owner on 21 December 2026 as the architectural baseline, subject to their documented technical spikes, provider selections, and remaining decision gates.

| ADR | Proposal |
|---|---|
| ADR-01 | One Next.js App Router application on the Node runtime, organized as a modular monolith |
| ADR-02 | Strict TypeScript, pnpm, Tailwind CSS, shadcn/ui, React Hook Form and Zod |
| ADR-03 | MongoDB Atlas replica set with the official MongoDB Node driver and Zod |
| ADR-04 | Better Auth with MongoDB adapter, admin and 2FA plugins; application-owned permissions; staff changes through application commands |
| ADR-05 | Custom MongoDB-backed CMS |
| ADR-06 | R2 quarantine, private and public delivery storage; sealed copy and checksum verification before promotion |
| ADR-07 | Server Components first, selective dynamic rendering, public caching, client rendering for interactive parts |
| ADR-08 | Vercel Node hosting and Cloudflare DNS/CDN for assets |
| ADR-09 | Atlas Search for global search and listing text search; indexed MongoDB queries for listings without text search; canonical revalidation |
| ADR-10 | Resend through a provider interface; SMTP only after verified configuration |
| ADR-11 | Published snapshots separate from editable drafts |
| ADR-12 | Shared webinar coupon and expiring scoped download grants |
| ADR-13 | Optional GA4 behind consent, with first-party bounded metrics and audit trail |
| ADR-14 | Lazy-loaded Three.js/react-globe.gl with accessible country list |
| ADR-15 | One MongoDB-backed job queue and runner, with lease tokens; MongoDB rate limiter |

## 7. Required technical spikes

| Spike | Phase | Purpose | Completion evidence |
|---|---|---|---|
| Package compatibility | 01 | Select supported, compatible releases of Next.js, Node.js, Better Auth, MongoDB driver and UI packages | Pinned versions, compatibility notes and successful build |
| Replica-set transactions | 01 | Confirm transaction behavior for the selected MongoDB deployment | Transaction commit and rollback test on isolated replica set |
| Better Auth audit and endpoint control, D19 | 01 | Check whether auth writes can share a transaction with audit records, and whether blocking direct HTTP endpoints leaves application commands usable | Recorded results and selected audit path, including BR-34 fallback if needed |
| Atlas Search availability | 01 | Confirm search support in development and CI environments | Search index creation and query on isolated environment |
| Next.js caching behavior | 01 | Confirm cache and invalidation APIs for the pinned release | Documented behavior for public cache invalidation |
| R2 conditional upload and sealed copy | 03 | Confirm signed create-only upload and checksum continuity from sealed object to approved object | T47 results; currently NOT_RUN |
| PDF scanner, D17 | 03 | Select and test scanner against sealed bytes | Clean, infected, timeout and unavailable cases |
| Scheduler, D18 | 03 | Confirm a trigger that runs the job runner every minute | Observed invocation schedule |
| Shared-IP webinar flow | 06 | Validate limits across session, redemption, status and download | T46 results; currently NOT_RUN |

No spike has been executed.

## 8. Final technology stack

Proposed stack for approval:

| Layer | Technology |
|---|---|
| Application | Next.js App Router, Node runtime, modular monolith |
| Language | TypeScript, strict mode |
| Package manager | pnpm with lockfile |
| UI | Tailwind CSS, shadcn/ui, React Hook Form |
| Validation | Zod |
| Database | MongoDB Atlas replica set, official MongoDB Node driver |
| Authentication | Better Auth, MongoDB adapter, admin plugin, 2FA plugin |
| CMS | Custom CMS stored in MongoDB |
| Search | MongoDB Atlas Search |
| File storage | Cloudflare R2: quarantine, private and public delivery |
| Hosting | Vercel |
| DNS and asset CDN | Cloudflare |
| Email | Resend through provider interface; SMTP optional |
| Abuse challenge | Cloudflare Turnstile |
| Analytics | Optional GA4 behind consent; first-party metrics |
| Globe | Three.js and react-globe.gl, lazy-loaded |
| Background jobs | MongoDB-backed outbox and one scheduled runner |
| Testing | Vitest, Playwright, axe, Lighthouse, and a load-testing tool |

Exact package versions are selected and pinned during Phase 01 after compatibility checks. PDF scanner and minute scheduler remain unselected.

## 9. Phase 01 implementation checklist

Phase 01 begins only after explicit owner approval. Planned scope is foundation only.

- [x] Record owner approval for Phase 00 and for D01 and D02. Approval recorded on 21 December 2026.
- [ ] Create the repository foundation with Next.js App Router and the Node runtime.
- [ ] Configure strict TypeScript and pnpm with a lockfile.
- [ ] Configure Tailwind CSS at the foundation level.
- [ ] Select and pin compatible package versions after checking official documentation and security advisories.
- [ ] Add validated environment configuration and `.env.example` placeholders without secrets.
- [ ] Add one pooled MongoDB client for server-side use.
- [ ] Add migration and index-verification scripts.
- [ ] Configure CI for install, lint, typecheck, unit tests and build.
- [ ] Enforce server-only boundaries so client components cannot access database credentials.
- [ ] Add the minimal health endpoint.
- [ ] Run an isolated replica-set transaction test.
- [ ] Run the D19 Better Auth audit and endpoint-blocking spike.
- [ ] Check Atlas Search availability for development and CI.
- [ ] Check caching APIs for the pinned Next.js release.
- [ ] Record commands, results and unresolved issues in the progress tracker.
- [ ] Stop at the Phase 01 gate and wait for approval before Phase 02.

Phase 01 does not include public feature pages, editorial workflows, coupon redemption or production deployment.

## 10. Acceptance and exit criteria

### Phase 00 exit criteria
- [x] Documentation review of the complete v2.2 pack, including sources, completed for this report. Owner review remains pending.
- [x] Search pagination lookahead correction written into the specification.
- [x] D01–D20 reviewed by the owner, with decisions recorded or explicitly deferred to their phase gates. D01 and D02 approved. D03–D20 kept pending and deferred to their phase gates.
- [x] Architecture proposals and technology stack approved by the owner. ADR-01 through ADR-15 approved as the architectural baseline, subject to documented technical spikes, provider selections, and remaining decision gates.
- [x] Owner gives explicit approval to begin Phase 01.

Phase 00 status: complete. These criteria concern approval of the documentation baseline. They do not indicate that application features or acceptance tests are complete.

The pagination correction is a documentation change. Its acceptance test T50 remains NOT_RUN.

### Phase 01 exit criteria
- [ ] Approved foundation scope implemented.
- [ ] `pnpm` install from lockfile, lint, typecheck, tests and build succeed, with command output recorded.
- [ ] Isolated replica-set database connection and transaction test succeed.
- [ ] Environment validation rejects missing required configuration.
- [ ] Migration scripts run against the isolated development database.
- [ ] CI configuration runs the required checks.
- [ ] D19 spike results are recorded.
- [ ] Atlas Search availability check is recorded.
- [ ] No production data, secrets or deployment changes are introduced without approval.
- [ ] Progress tracker contains actual evidence.
- [x] Owner approves the Phase 01 result before Phase 02. Approved on 21 December 2026, subject to the documented limitations recorded in [20](20_PHASE_01_IMPLEMENTATION_REPORT.md). Phase 02 implementation still requires explicit approval of D03, D04 and the Phase 02 plan.

### Release acceptance
Release acceptance remains governed by document 10. It requires execution of the acceptance tests, security and performance evidence, backup restoration, approved legal content and owner sign-off. None of those results exists yet.

## 11. Decision recorded

On 21 December 2026, the project owner approved the v2.2 architecture baseline, including the pagination amendment, and authorized Phase 01 only. Phase 02 requires separate explicit approval.
