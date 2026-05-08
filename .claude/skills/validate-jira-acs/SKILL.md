---
name: validate-jira-acs
description: Use when given a Jira ticket key and asked to validate, check, verify, or test acceptance criteria (ACs). Triggers on phrases like "validate ACs", "check ticket ACs", "are the ACs met", "verify acceptance criteria for TICKET-123", or when reviewing a ticket before merging/closing.
---

# Validate Jira Acceptance Criteria

## Overview

Fetches a Jira issue, extracts every acceptance criterion, and verifies each one against the current codebase — reporting a clear pass/fail verdict per AC.

## When to Use

- User provides a Jira ticket key and asks to validate/check/verify ACs
- Pre-merge or pre-close review of a ticket
- Confirming that implementation satisfies requirements

## Process

### Step 1 — Fetch the Jira issue

Use `mcp__jira__getJiraIssue` with the ticket key provided by the user.

```
mcp__jira__getJiraIssue({ issueKey: "PROJECT-123" })
```

### Step 2 — Extract acceptance criteria

ACs may appear in different places depending on the team's Jira setup. Check in this order:

1. **Custom field** named `Acceptance Criteria`, `AC`, or similar (look in the `fields` object)
2. **Description** — scan for a section titled "Acceptance Criteria", "AC", "Definition of Done", or a checklist (`- [ ]` / `* `)
3. **Comments** — if description has none, scan the most recent comments for AC lists

Parse each criterion as a discrete, independently testable statement. Number them for traceability.

**If no ACs are found:** stop and report to the user — do not proceed with a silent pass.

### Step 3 — Validate each AC

For every AC, determine what kind of check is needed:

| AC type | How to validate | 
|---|---|
| UI / user-facing behaviour | Read relevant component/page code; look for feature flags, conditionals, copy |
| API / endpoint | Read route handler and service logic; check request/response shape |
| Business rule | Trace logic in service/domain layer; check edge cases |
| Test coverage | Search for test files that exercise the AC scenario |
| Configuration / environment | Check config files, env vars, feature toggles |
| Data model | Check schema, migrations, model definitions |

Use `grep`, `Read`, and `Bash` to locate and inspect relevant code. Do **not** rely on memory — always read the file.

### Step 4 — Report results

Output a structured summary:

```
## AC Validation — PROJECT-123: <ticket title>

| # | Acceptance Criterion | Status | Evidence |
|---|---|---|---|
| 1 | <AC text> | ✅ PASS | src/foo/bar.ts:42 — logic present |
| 2 | <AC text> | ❌ FAIL | No implementation found |
| 3 | <AC text> | ⚠️ PARTIAL | Logic present but no test coverage |

### Overall: X/N passed

#### Failures
- AC 2: <explain what is missing or wrong>

#### Partials
- AC 3: <explain what is incomplete>
```

Use these statuses:
- **✅ PASS** — implementation found and satisfies the criterion
- **❌ FAIL** — implementation missing or clearly does not satisfy the criterion
- **⚠️ PARTIAL** — implementation exists but is incomplete (e.g. logic present, no tests; or happy path only)
- **⏭️ SKIP** — AC cannot be validated from code alone (e.g. UX review, manual QA required) — explain why

## Common Mistakes

**Marking PASS without reading the code.** Always find and read the relevant file/line before passing an AC.

**Treating the whole description as one AC.** Split into atomic, independently verifiable statements.

**Giving up if no "Acceptance Criteria" header exists.** Look for bullet lists, checkboxes, or numbered items anywhere in the description.

**Reporting FAIL for out-of-scope ACs.** If an AC requires manual/QA verification, mark it SKIP with an explanation rather than FAIL.

## Example

User: "Validate ACs for PROJ-456"

1. Call `mcp__jira__getJiraIssue({ issueKey: "PROJ-456" })`
2. Find ACs in description:
   - "User can reset their password via email link"
   - "Reset link expires after 24 hours"
   - "User sees an error if link is expired"
3. Grep for `resetPassword`, `passwordReset`, `expir` in codebase
4. Read matching files, check each condition
5. Report table with pass/fail per AC
