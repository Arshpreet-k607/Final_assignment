# Secure Coding Final Assignment Project

This repository contains an intentionally vulnerable Node.js web app for secure coding analysis.

## Why this project fits your assignment

- You can explain all code paths and vulnerabilities.
- It supports peer code review directly in GitHub pull requests.
- It includes GitHub Actions for automated security checks.
- It supports terminal-based security testing (`npm audit`, ESLint security rules).

## Project setup

1. Install dependencies:

```bash
npm install
```

2. Run the app:

```bash
npm start
```

3. Open:

- http://localhost:3000

## Demo credentials

- admin / admin123
- student / password

## Assignment checklist

1. Create a new GitHub repository and push this code.
2. Invite at least one classmate as collaborator.
3. Ask classmate to perform peer review with code comments (and optional PR).
4. Run GitHub Actions workflows:
   - `Security CI` (eslint security checks + npm audit)
   - `ZAP Baseline Scan`
5. Run local dedicated scan tool(s):
   - `npm run scan:local`
6. Finalize the report in `SECURITY_AUDIT_REPORT.md`.
7. Export to PDF and submit to Dropbox.

## Suggested Git commands

```bash
git init
git add .
git commit -m "Initial insecure app for security final"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## How to request peer review

Use the message in `PEER_REVIEW_REQUEST_TEMPLATE.md` and ask reviewers to:

- Add inline comments on insecure code patterns.
- Open a pull request titled `Peer Security Review - <name>`.
- Keep comments focused on vulnerability type, exploitability, and fix suggestions.

## Security warning

This app intentionally contains vulnerabilities for educational use. Do not deploy it publicly.
