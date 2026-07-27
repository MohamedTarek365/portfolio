# Portfolio Mentoring Progress

## Phase 1: Production Ready Portfolio

---

# Day 2 — React Router Migration

## Sprint Goal

Transform the portfolio from a single-page tab-based application into a true multi-page React application using React Router, improving navigation, scalability, and SEO readiness.

---

## Completed ✅

### Task 1 — React Router Migration

- Installed and configured React Router.
- Replaced tab-based navigation with real routes.
- Created dedicated pages for the main sections.
- Navigation now updates the browser URL correctly.
- Browser Back/Forward navigation works as expected.

Status:

✅ Done

---

### Task 2 — Navigation Refactor

- Updated Navbar to use React Router navigation.
- Removed dependency on the old active tab state.
- Every page now has its own unique URL.
- Project architecture is now based on page routing instead of conditional rendering.

Status:

✅ Done

---

### Task 3 — Admin Route

- Removed Admin Dashboard from the public navigation bar.
- Added a dedicated admin route.

Current route:

```
/admin-login
```

This prepares the project for a future authentication flow.

Status:

✅ Done

---

### Task 4 — 404 Page

Implemented a dedicated Not Found page.

Features:

- 404 title
- "Page Not Found" message
- Back to Home button
- Catch-all route using:

```tsx
<Route path="*" element={<NotFound />} />
```

Status:

✅ Done

---

## Architecture Improvements

### Navigation

Before

- Single Page Application
- Tab-based rendering
- No unique URLs
- Difficult browser navigation

After

- Multi-page React application
- Real URL routing
- Better scalability
- Browser history support
- SEO-ready architecture

---

## Deferred Tasks
## Known Issue

### Admin Login Authentication Bug

**Status:** ⚠️ Open

### Description

After completing the React Router migration, an authentication issue was discovered in the Admin Login flow.

Although the user enters the correct password, authentication fails and the application remains on the Login page.

### Current Behavior

- User navigates to `/admin-login`.
- Password is entered correctly.
- Login request fails (or is rejected).
- Error message is displayed:
  - *"Incorrect password. Please enter the secure password."*
- Dashboard is never rendered.

### Initial Investigation

Possible causes include:

- Incorrect implementation of the `/api/auth/login` endpoint.
- Invalid token generation or response from the backend.
- Incorrect comparison against the stored token.
- Authentication state is not being updated correctly after login.
- LocalStorage validation compares against a literal string instead of the actual environment variable.

Current code:

```ts
savedToken === "process.env.vite_ADMIN_PASSWORD"
```

This compares the token to a plain string, not the environment variable value.

### Priority

🔴 High

### Planned Fix

- Review `/api/auth/login`.
- Verify password validation.
- Verify token generation and response.
- Fix LocalStorage authentication logic.
- Redirect authenticated users to the Admin Dashboard.
- Improve authentication flow before continuing backend refactoring.

### Admin Authentication Refactor

Reason:

The current Admin component still contains both Login UI and Dashboard logic.

This will be separated into:

- Admin Login
- Admin Dashboard

during a future refactoring sprint.

Status:

⏳ Deferred to Admin Panel Refactor Sprint

---

## Mentor Review

Result:

✅ Approved

Feedback:

- React Router migration was completed successfully.
- Navigation architecture is significantly cleaner.
- Admin panel is now isolated from public navigation.
- Project structure is much easier to scale.
- Foundation is ready for Protected Routes and SEO improvements.

Overall Score:

**10/10**

---

## Lessons Learned

- Every major section should have its own route.
- URLs are part of the application's architecture.
- Navigation should rely on React Router instead of component state.
- Admin pages should never appear in the public navigation.
- A dedicated 404 page improves user experience and application completeness.

---

## Next Sprint

Day 3 — Backend & API Refactoring

Goals:

- Secure the public API.
- Protect sensitive endpoints.
- Split public and private API responsibilities.
- Prepare the backend for future authentication improvements.
- Begin restructuring the Admin backend architecture.
```