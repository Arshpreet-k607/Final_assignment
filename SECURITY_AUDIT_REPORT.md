# Security Audit Report

## 1. Project Information

- Project Name: Insecure Notes App
- Repository: https://github.com/Arshpreet-k607/Final_assignment
- Auditor: Arshpreet Kaur
- Date: April 18, 2026
- Scope: Full codebase and runtime behavior

## 2. Methodology

### 2.1 Review approach

- Manual code review of authentication, authorization, input handling, data exposure, and error handling.
- Peer review evidence collected through GitHub pull request comments.

### 2.2 Automated testing used

- GitHub Actions:
  - Security CI (`npm audit`, ESLint security checks)
  - ZAP Baseline Scan (DAST)
- Dedicated terminal-based tools (local execution):
  - `npm audit --audit-level=moderate`
  - `eslint` with `eslint-plugin-security`

### 2.3 Dedicated tool execution evidence

Command run:

`npm run scan:local`

Observed output summary:

- `npm audit`: found 0 vulnerabilities in package dependencies at the configured threshold.
- `eslint-plugin-security`: reported 1 warning for dangerous command execution pattern in `app.js` (`security/detect-child-process`).

Scripted command run:

`powershell -ExecutionPolicy Bypass -File scripts/run-security-scan.ps1`

Observed output summary:

- Reproduced the same results as `scan:local`.
- Confirms repeatable local security scanning process for instructor demonstration.

## 3. Vulnerability Findings

| ID | Vulnerability | Location | OWASP Top Ten | Risk | Evidence | Recommended Fix |
|---|---|---|---|---|---|---|
| V-01 | Missing authorization for admin endpoint | `app.js` route `/admin` | A01:2021 Broken Access Control | HIGH | Non-admin or unauthenticated users can access sensitive admin data | Enforce role-based authorization middleware |
| V-02 | Plaintext credentials and weak session secret | `data/users.json`, `app.js` | A02:2021 Cryptographic Failures | HIGH | Passwords stored in plaintext and static weak secret | Hash passwords with bcrypt and move secrets to environment variables |
| V-03 | Command injection in ping endpoint | `app.js` route `/ping` | A03:2021 Injection | CRITICAL | Unsanitized host input is interpolated into shell command | Use allowlist validation and `execFile` with fixed arguments |
| V-04 | Stored XSS in notes rendering | `views/index.ejs`, `views/dashboard.ejs` | A03:2021 Injection | HIGH | User note content rendered unescaped via `<%- ... %>` | Escape output (`<%= ... %>`) and sanitize HTML input |
| V-05 | Sensitive data exposure in admin page | `views/admin.ejs` | A01:2021 Broken Access Control | MEDIUM | Full user records including passwords are displayed | Remove sensitive fields and restrict access |
| V-06 | Verbose error handling leaks internals | `app.js` error middleware | A05:2021 Security Misconfiguration | MEDIUM | Stack traces exposed in HTTP response | Return generic errors in production and log securely |

## 4. Security Risk Prioritization (Fix Order)

1. V-03 Command injection in `/ping` (CRITICAL)
2. V-01 Missing authorization on `/admin` (HIGH)
3. V-04 Stored XSS in note rendering (HIGH)
4. V-02 Plaintext credentials and weak session secret (HIGH)
5. V-06 Verbose stack-trace exposure (MEDIUM)
6. V-05 Sensitive data exposure in admin page (MEDIUM)

Rationale:

- CRITICAL and HIGH findings have direct exploit paths and should be remediated before release.
- MEDIUM findings should be fixed in the same sprint to reduce attack surface and information leakage.

## 5. Detailed Mitigation Plan (OWASP-aligned)

### Phase 1: Immediate fixes (Day 1-2)

- Replace shell command execution with safe process invocation (`execFile`) and strict host allowlist validation.
- Add `requireLogin` + role-based middleware (`requireAdmin`) on `/admin`.
- Escape all user-generated output and block unsafe HTML payloads.
- Add request validation for login and note input fields.

### Phase 2: Identity and secret hardening (Day 3-4)

- Hash passwords using `bcrypt` (salt rounds >= 10).
- Migrate credentials to a datastore and remove hardcoded plaintext passwords.
- Move session secret to environment variables and rotate secret each environment.
- Set secure cookie options: `httpOnly`, `secure`, `sameSite`.

### Phase 3: Configuration and observability hardening (Day 5)

- Add secure headers (Helmet) and disable verbose error stack output in production.
- Add structured logging without sensitive data.
- Introduce rate limiting on auth and sensitive endpoints.
- Restrict CORS and disable unnecessary framework metadata.

### Phase 4: Continuous assurance (Day 6-7)

- Keep GitHub Actions security workflows mandatory on pull requests.
- Add dependency update policy and monthly review cycle.
- Re-run peer review and local scans after remediation.
- Add baseline security regression checks to pre-merge review checklist.

## 6. Verification Plan

- Re-run `Security CI` workflow and confirm no blocking issues.
- Re-run `ZAP Baseline Scan` and compare alerts before/after fixes.
- Re-test vulnerable routes manually with proof that exploits no longer work.

## 7. Evidence to present during face-to-face assessment

- GitHub commit history and open PR review comments.
- GitHub Actions run logs for Security CI and ZAP Baseline.
- Local terminal output of:
  - `npm run scan:local`
  - `powershell -ExecutionPolicy Bypass -File scripts/run-security-scan.ps1`
- Final PDF generated from this report.

## 8. Conclusion

This audit identified multiple high-risk vulnerabilities across access control, injection, and cryptographic hygiene. The remediation plan prioritizes exploitable issues first and aligns fixes with OWASP secure coding practices.

---

## Submission Notes

Before PDF export:

- Add screenshots of GitHub Actions runs and peer review comments.
- Add commit history screenshot for face-to-face demonstration.
- Export as PDF and upload to project Dropbox.
