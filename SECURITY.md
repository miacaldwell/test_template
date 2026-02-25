# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability, please report it responsibly.

**Do not open a public GitHub issue.**

Instead, email **security@aldenscientific.net** with:

- A description of the vulnerability
- Steps to reproduce
- Potential impact

<!-- TODO: Update the email address above to match your organization -->

We will acknowledge receipt within 48 hours and aim to provide a fix or mitigation plan within 7 days.

## Supported Versions

| Version | Supported |
|---------|-----------|
| Latest  | Yes       |

## Best Practices

- Never commit secrets or credentials (`.env`, `.npmrc` are gitignored)
- Keep dependencies up to date (Dependabot is configured)
- Review PRs for hardcoded tokens, API keys, or PII before merging
