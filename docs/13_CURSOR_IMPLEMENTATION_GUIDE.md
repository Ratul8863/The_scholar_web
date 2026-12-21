# 13 — Cursor Agent implementation guide

Use after phase 00 approval. Copy the pack into repository root (merge with existing docs only after inspecting them). Keep sources read-only. Place instructions below in root AGENTS.md or agent prompt, adjusted for existing rules. Do not replace unrelated repository instructions.

## Master prompt (copy)
```text
You are the lead full-stack engineer for The Scholar. Read README.md,
sources/BRIEF-v2.0.md and every relevant docs/00–21 document before making
changes. This is a CMS-driven global opportunities platform, not a blog/store.
User-approved decisions in docs/00 govern implementation; flag any conflict
with the original brief or unapproved blocking decision before coding.

Stack: Next.js App Router frontend + backend (Node runtime), strict TypeScript,
MongoDB Atlas official driver + Zod, Better Auth MongoDB adapter + admin/MFA,
Tailwind, R2 private/quarantine/public delivery, pnpm. Verify exact package
versions and official APIs during Phase 01; don't invent compatibility.
Use modular monolith ports/repositories/services; components never query DB.
RSC first; selectively SSR and cache only public DTOs; CSR for interactions.
No visitor auth, payment, checkout, ticketing or LMS.
Enforce all business rules, auth/permissions and validation server-side.
No draft/private data in public caches, no public PDF URLs, no secrets in logs.
Preserve live snapshot while editing draft. Atomic coupon redemption and
idempotency; scoped expiring grant. Use actual replica-set tests.
Apply BR-37 through BR-43: shared-network limits across the webinar workflow,
sealed upload bytes and checksum-matched promotion, blocked direct Better Auth
staff-management endpoints, taxonomy name reservations, canonical search
revalidation, verification invalidation, and lease-token job completion.
Keep D17–D20 as blockers until their decisions are recorded.
No fake production opportunities, source links or claims.

Only perform phase I explicitly name. First inspect the repository, summarize
existing implementation and conflicts, relevant FR/BR/API/test IDs, files,
schema/index changes and expected verification. Wait for approval if
there is a blocker or material change. Do not add unrequested scope.
Implement small cohesive changes. Update docs and migrations when necessary.
Run pnpm lint/typecheck/test/build and focused integration/e2e as available;
report exact commands and PASS/FAIL/BLOCKED honestly, not inferred testing.
Do not commit/push/merge/deploy or mutate production without explicit approval.
Update docs/14_IMPLEMENTATION_PROGRESS.md with evidence and open issues.
Stop at phase gate. Do not automatically start next phase.
```

## Phase prompts
| Phase | Prompt |
|---|---|
| 00 | Audit all source/doc conflicts, produce decision log for D01–D20, verify project readiness; no implementation. |
| 01 | Bootstrap only approved architecture, Node/Next compatibility, pnpm, strict TS, env validation, pooled Mongo, migration/index scripts, CI and health. Run isolated replica-set test. |
| 02 | Implement public UI system and responsive core components using development fixtures only; show preview at 360/768/1440, keyboard states, owner feedback. |
| 03 | Implement Better Auth, staff MFA/onboarding, server RBAC, admin shell, editorial snapshot engine, taxonomy, settings, audited media pipeline and outbox. Test direct requests, roles, concurrency and private files. Include T47, T48, T49 and T52. Resolve D17–D20 before phase exit. |
| 04 | Implement scholarships/opportunities data and workflow, URL filters/cursors, status/timezones/verification, public details, index explain. Include canonical search revalidation T50 and verification invalidation T51. |
| 05 | Implement events and registration rules, past/upcoming views, SEO and event relations, no ticketing. |
| 06 | Implement learning ebook subtype/campaigns and secure private downloads. Run 100-request race plus idempotency, expired/revoked/wrong ebook and direct R2 negatives. Run shared-IP workflow test T46. |
| 07 | Complete learning/public external materials, articles/pages/hero, dynamic homepage, global search, contact/newsletter with outbox and consent. |
| 08 | Implement globe as lazy enhancement backed by same visibility/status query, accessible fallback; test counts and mobile performance. |
| 09 | Implement ad placements and admin reports, server authoritative redemption stats, consent-based analytics, scoped access. |
| 10 | Complete metadata, structured data, sitemap, cache freshness, full acceptance tests, security review, real staging load and recovery evidence; seek owner launch approval. |

## Phase report format
- Scope and IDs; approved decisions applied.
- Files changed; schema/index/action/UI changes.
- Commands and results with commit hash and environment.
- Risks, blocked tests, staging-only actions, user decisions.
- Next phase readiness; do not claim complete if gate unmet.
