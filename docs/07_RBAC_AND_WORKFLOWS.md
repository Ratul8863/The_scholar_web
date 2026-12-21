# 07 — Role-based access control and staff workflows

Role names ADMINISTRATOR, EDITOR, RESEARCHER, AD_MANAGER. Default deny. Single primary role; app-managed canReview and canPublish grants (staffGrants) for EDITOR; no implicit privilege union. Authorization function authorize(actor, resource, operation, entityScope), with current account/role/grant/MFA check.

Legend Y permitted, O own or assigned records only, R editor review grant, P editor publish grant, A administrator audited, — denied.
| Permission | Admin | Editor | Researcher | Ad manager |
|---|---:|---:|---:|---:|
| dashboard own scoped data | Y | Y | Y | Y |
| scholarship/opportunity list & read drafts | Y | Y | O | — |
| scholarship/opportunity create/edit draft | Y | Y | O | — |
| submit catalog review | Y | Y | O | — |
| approve/reject another author's draft (any editorial type) | Y | R | — | — |
| assign records | Y | R | — | — |
| publish/schedule/unpublish/feature catalog | A | P | — | — |
| archive/delete/restore catalog | A | P (archive only) | — | — |
| event/learning/article draft, submit | Y | Y | — | — |
| event/learning/article publish/schedule | A | P | — | — |
| event/learning/article archive/delete/restore | A | P (archive only) | — | — |
| hero/pages/settings changes | Y | — | — | — |
| country/category create/deactivate | Y | read | read | — |
| upload content media & attach | Y | Y | O (catalog) | — |
| upload ad media & attach | Y | — | — | Y |
| view private ebook PDF preview | Y | Y (authorized edit) | — | — |
| coupons create/change/revoke grant/report | Y | — | — | — |
| ads CRUD and report | Y | — | — | Y |
| subscribers read/export | Y | — | — | — |
| contact messages read/resolve | Y | — | — | — |
| staff roles/invite/ban/revoke | Y | — | — | — |
| reports general | Y | scoped content aggregates | own queue | ad scope |
| audit/job management | Y | — | — | — |
| own account / MFA / logout | Y | Y | Y | Y |

Researcher sees created and assigned records, updates source and check date in draft, and cannot set VERIFIED or publish. Stale records are assigned by admin or a reviewer (A27). No self-approval (BR-33). Grants never authorize coupons, staff or settings. Admin emergency exception requires reason and audit, not validity bypass. Media upload purpose checked on intent, finalize, preview and attach. Ban, unban, role and grant changes are administrator only and audited (BR-34). Admin can see campaign counts/redemptions but not raw coupon hashes or grant secrets.

If a verified scholarship or opportunity draft changes a verification-sensitive field listed in BR-42, its verification status becomes NEEDS_REVIEW. Only an eligible reviewer can set VERIFIED again. The change also invalidates review approval under BR-03. The live snapshot remains unchanged until a newly verified version is published.

Staff-management permissions in this matrix apply to application commands and to every HTTP endpoint that could perform the same change. Direct Better Auth endpoints for user creation, role changes, password assignment to another user, account updates of another user, ban, unban, session listing and revocation, impersonation and user removal are rejected by the auth route allowlist (BR-39). These operations use A19, A20, A25 and A26, with administrator authorization, completed MFA and audit. Last-active-administrator protection is serialized through `adminGuard`, including concurrent ban and demotion requests. Unban does not restore previous sessions.

## State transition table
| Current | Command | Next | Live effect |
|---|---|---|---|
| none | create | draft v1 | none |
| draft | save | draft version+1 | none |
| draft | submit | in-review | none |
| in-review | save/reject | draft | none |
| in-review | approve by eligible reviewer | approved | none |
| approved | edit | draft | none |
| approved | publish | approved draft retained | live snapshot replaces atomically |
| approved | schedule | approved + frozen schedule | previous live unchanged |
| scheduled | due/revalidated job | scheduled cleared | new live set |
| any live | unpublish/archive | existing draft retained | visibility withdrawn/archived, schedule cancelled |
| any non-deleted | delete | soft-deleted | hide and cancel schedule |
| soft-deleted | restore | draft | no auto-live |
Version check on each transition; request collision 409. Separate business status does not modify editorial state. Preview displays chosen draft/approved snapshot, no public URL. Staff onboarding: owner bootstrap → admin invites email → short-lived setup/reset token → password set → verified email → TOTP enroll + recovery code handling → enabled staff. Until MFA complete only account setup/exit routes. On role change/ban revoke current sessions, fetch up-to-date role and MFA at privileged boundary, prevent last-admin lockout. No impersonation feature; reject built-in impersonation and other staff-management endpoints that are not application commands (BR-39). Verify actual library MFA behavior including trusted devices; no persistent bypass for staff. Disabling or resetting MFA leaves the account unable to perform privileged operations until MFA is enrolled and verified again. Log privileged access events without auth secrets.
