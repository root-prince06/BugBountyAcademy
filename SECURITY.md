# Security policy

The academy is a static local-first learning tool. It does not authorize testing of third-party systems. Never store credentials, tokens, personal data or unredacted target evidence.

## Threat model
Untrusted backup files, browser-local data, external links, dependency changes and malicious markup are primary concerns. Escape rendered user content, validate imports, restrict script origins, and avoid executing arbitrary user input. Browser storage is not encrypted and is accessible to scripts on the same origin. GitHub Pages projects under the same account may share an origin.

## Reporting
Use GitHub private vulnerability reporting if enabled, or contact the repository owner privately without publishing sensitive evidence. Do not test unrelated services. No bounty is promised.

## Limitations
CSP is a meta policy, not a server header. Inline styles remain allowed. Full security and accessibility audits are outstanding.
