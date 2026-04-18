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

## Collaborator and peer review workflow

1. In GitHub, open Settings > Collaborators and add at least one classmate.
2. Share the repository URL and the template in `PEER_REVIEW_REQUEST_TEMPLATE.md`.
3. Ask reviewer to open a PR and comment directly on vulnerable code lines.
4. Ask reviewer to include OWASP category and risk level in comments.
5. Keep the PR unmerged for face-to-face assessment evidence.

## Create assignment PR without merge

1. Push branch `final-assignment` to origin.
2. Open Pull requests > New pull request.
3. Base branch: `main`.
4. Compare branch: `final-assignment`.
5. Title suggestion: `Final Assignment Submission - Security Review Evidence`.
6. Submit PR and do not merge.

## Instructor demonstration evidence checklist

- Commit history visible in GitHub
- Collaborator added in repository settings
- Peer review PR with inline comments
- Security CI workflow run result
- ZAP Baseline workflow run result
- Local terminal scan output (`npm run scan:local`)
- Final PDF version of security audit report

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
