# Test Plan: SauceDemo Login Flow

**Target:** https://www.saucedemo.com/
**Seed:** tests/seed.spec.ts
**Date:** 2026-07-15

## Overview
This plan covers the core SauceDemo authentication behaviors for the login page, including successful authentication, account lockout, and validation errors for missing or invalid credentials. The scenarios focus on the user-visible error states and the expected post-login landing page.

## Preconditions
- The SauceDemo application is reachable at the target URL.
- The login page is loaded and the username, password, and login button are available.
- Test data uses the known demo accounts and the shared password secret_sauce.

## Scenarios

### Scenario 1.1 — Standard user logs in successfully
- **Priority:** P0
- **Tags:** @smoke @regression
- **Preconditions:** The user is on the SauceDemo login page and the account standard_user is available.
- **Steps:**
  1. Enter username standard_user — expected: the username field contains the entered value.
  2. Enter password secret_sauce — expected: the password field contains the entered value.
  3. Click the Login button — expected: the user is redirected to the inventory page.
- **Assertions:**
  - The Products page is displayed.
  - The inventory page header or product listing is visible after authentication.
- **Edge cases considered:**
  - Session state from a prior login is cleared before the test starts.
  - The login button remains enabled until the form is submitted.

### Scenario 1.2 — Locked-out user shows the locked error
- **Priority:** P0
- **Tags:** @regression
- **Preconditions:** The user is on the SauceDemo login page and the account locked_out_user is available.
- **Steps:**
  1. Enter username locked_out_user — expected: the username field contains the entered value.
  2. Enter password secret_sauce — expected: the password field contains the entered value.
  3. Click the Login button — expected: the user remains on the login page and an error banner is displayed.
- **Assertions:**
  - The error message indicates that the user has been locked out.
  - The inventory page does not appear after submission.
- **Edge cases considered:**
  - The error message should not be confused with a validation warning for empty fields.
  - The user should remain on the login form after a failed login attempt.

### Scenario 1.3 — Empty username submission shows validation error
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** The user is on the SauceDemo login page.
- **Steps:**
  1. Leave the username field empty — expected: the field remains blank.
  2. Enter password secret_sauce — expected: the password field contains the entered value.
  3. Click the Login button — expected: the login attempt is rejected and an error banner is shown.
- **Assertions:**
  - The error message indicates that the username is required.
  - The user remains on the login page.
- **Edge cases considered:**
  - The password field may contain a value while the username is blank.
  - The validation should trigger before any navigation to the inventory page.

### Scenario 1.4 — Empty password submission shows validation error
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** The user is on the SauceDemo login page.
- **Steps:**
  1. Enter username standard_user — expected: the username field contains the entered value.
  2. Leave the password field empty — expected: the password field remains blank.
  3. Click the Login button — expected: the login attempt is rejected and an error banner is shown.
- **Assertions:**
  - The error message indicates that the password is required.
  - The user remains on the login page.
- **Edge cases considered:**
  - The username is present while the password is blank.
  - The validation should not allow a navigation attempt to the inventory page.

### Scenario 1.5 — Invalid credentials show authentication error
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** The user is on the SauceDemo login page.
- **Steps:**
  1. Enter username standard_user — expected: the username field contains the entered value.
  2. Enter password secret_sauce_wrong — expected: the password field contains the entered value.
  3. Click the Login button — expected: the login attempt is rejected and an error banner is shown.
- **Assertions:**
  - The error message indicates that the username and password do not match any user in the service.
  - The user remains on the login page.
- **Edge cases considered:**
  - The test should distinguish invalid credentials from the locked-out account scenario.
  - The error state should be clearly visible and not mistaken for a successful login.

## Not covered (and why)
- Logout and navigation beyond the login page are not covered because this plan is scoped to the login flow only.
- Additional inventory and checkout behavior are out of scope for this feature-focused plan.
