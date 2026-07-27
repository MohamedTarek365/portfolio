# Portfolio Mentoring Progress

## Phase 1: Production Ready Portfolio

---

# Day 1 — Security Foundation

## Sprint Goal
Improve the project's security foundation and identify security weaknesses before starting major architectural refactoring.

## Completed ✅

### Task 1 — Remove Secrets from Source Code
- Removed hardcoded secrets from the source code.
- Moved sensitive values to `.env`.
- Verified that secrets are no longer committed inside the project.
- Planned to add `.env.example`.

Status: ✅ Done

---

### Task 2 — API Security Audit

Performed a complete audit of all backend endpoints.

| Endpoint | Method | Classification | Status |
|----------|--------|---------------|--------|
| /api/auth/login | POST | Public | ✅ Reviewed |
| /api/data (GET) | GET | Should be Private | ⚠ Critical Issue |
| /api/data (POST) | POST | Private | ✅ Reviewed |
| /api/messages | POST | Public | ✅ Reviewed |
| /api/messages | GET | Private | ✅ Reviewed |
| /api/messages/update | POST | Private | ✅ Reviewed |
| /api/gemini/chat | POST | Public | ✅ Reviewed |
| SPA Fallback | GET | Public | ✅ Reviewed |

### Critical Finding

`GET /api/data`

Currently returns the entire database without authentication, including private messages submitted by visitors.

Priority:
🔴 Critical

---

## Deferred Tasks

### Hide Admin Navigation
Reason:
Waiting for React Router migration to avoid duplicate work.

Status:
⏳ Deferred to Day 2

---

### Public API Refactor
Reason:
Will be implemented during backend restructuring.

Status:
⏳ Deferred to Day 3

---

## Mentor Review

Result:
✅ Approved

Feedback:

- Good separation between Public-by-design and Public-by-mistake endpoints.
- Every endpoint includes a clear justification.
- Audit focused on analysis instead of premature implementation.
- Critical security issue correctly identified.

Overall Score:

10/10

---

## Lessons Learned

- Perform an audit before refactoring.
- Separate Authentication from Authorization.
- Public endpoints are not necessarily insecure.
- Every endpoint should have a clear ownership and access level.
- Security improvements should be implemented incrementally.

---

## Next Sprint

Day 2 — React Router Migration

Goals:

- Introduce React Router.
- Replace tab-based navigation with real routes.
- Create dedicated pages.
- Add `/admin/login`.
- Prepare the project for SEO improvements.
