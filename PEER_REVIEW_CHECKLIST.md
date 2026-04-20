# Peer Review Checklist

Use this checklist while reviewing your classmate's repository.

## Code Review Focus

- Verify if authentication is enforced for sensitive routes
- Check authorization logic for admin-only actions
- Look for injection risks in user inputs and command execution
- Check for plaintext credentials, weak secrets, and exposed tokens
- Check for XSS risks in template rendering
- Check for verbose error messages leaking internals

## OWASP Mapping

For each finding, map to an OWASP Top Ten category when possible.

## Risk Rating

Assign one risk level to each finding:

- LOW
- MEDIUM
- HIGH
- CRITICAL

## Required Evidence for Assignment

- At least one inline GitHub comment on code
- One pull request opened for peer review discussion
- Reviewer notes reference vulnerability type and mitigation
