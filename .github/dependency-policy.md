# Dependency management and activation

Weekly Monday npm and Actions version updates. Routine npm minor/patch updates are proposed; framework packages are grouped. Major changes and non-allowlisted packages require human review. Dependabot security updates and alerts must stay enabled; routine version restrictions do not turn them off. Review security updates promptly, including any necessary major migration. Do not dismiss PR #5 before checking the security alert that may have triggered it.

## Python dependency standard

New Python projects use uv with an independent pyproject.toml, uv.lock and .python-version, plus locked Ruff, Pytest, Pyright and pip-audit dev dependencies. Python 3.12 is the initial teaching default; choose another supported version when a lab requires it. Add the actual project directory under a weekly uv Dependabot entry in the same PR. There are no tracked Python project manifests at the time this policy is introduced, so the configuration documents an example rather than scheduling updates against nonexistent directories. All Python dependency PRs require review; the existing auto-merge allowlist is npm-only.

The Python CI job discovers tracked pyproject.toml files, requires a committed lockfile and version file, runs locked sync, lint, formatting, type checks, tests and vulnerability scanning for each independent project. A repository without Python projects reports that explicitly. Standard-library standalone scripts are exempt from project creation, not from validation appropriate to their purpose. Do not use an unpinned tool download to bypass project dependencies. See [Python setup](../getting-started/python/README.md).

## Automatic patch eligibility

Only same-repository Dependabot npm PRs changing the website manifest and committed npm v3 lockfile, with stable patch-only upgrades of @fontsource/inter, @fontsource/jetbrains-mono or simple-icons. No transitive package changes, scripts, workflow changes, prereleases, new packages, minor/major changes or known security-labelled updates are eligible. Security-related updates require manual review; the workflow detects title/label signals but cannot independently prove absence of a security advisory. Keep the auto-merge variable off if security classification cannot be trusted. GitHub's strict required build and python-validation checks must be enforced from GitHub Actions (app ID 15368); no bypass. The workflow inspects PR data through the API, not PR code. If eligibility cannot be established, skip and review manually. Use native GitHub merge API with exact head SHA and explicitly dispatch the existing main deployment workflow after successful merge.

## Maintainer activation checklist (after this PR passes and is merged)

1. Review Settings > Security / Advanced Security: dependency graph, Dependabot alerts and security updates stay enabled. Inspect PR #5 and its associated alerts; do not ignore an unresolved vulnerability.
2. Download the candidate lockfile artifact from the first successful installation, verify it against the same manifest, commit it through a separate PR and confirm npm ci passes. Never commit a fabricated lockfile.
3. Settings > Rules > Rulesets > Protect Main Branch: retain required PR, deletion and force-push protection; add required status checks `build` and `python-validation` from GitHub Actions; enable Require branches to be up to date before merging. Keep existing approval requirements. No automation bypass actor. Confirm merge commits are permitted. If the check context is different, update the policy/workflow together after review.
4. Verify CI tests on the current website and resolve failures (including actual accessibility and link issues). Then create repository Actions variable `ACADEMY_PATCH_AUTOMERGE=true`. The variable is intentionally unset by default. No personal access token or secret is needed. If write permissions or required rules block the merge, leave it for manual review; never weaken protection.
5. Verify the first eligible Dependabot merge and the explicitly dispatched main workflow. Turn the variable off immediately if anything is unexpected.

## Validation

Install with npm ci when lockfile exists, production build, static internal route/asset/HTML anchor validation (external URLs not requested), Chromium Playwright tests and axe WCAG A/AA automated scans, npm audit high/critical gate. Axe is not a complete accessibility certification. Existing vulnerabilities or broken links are failures to investigate, not reasons to bypass checks. The npm audit threshold does not suppress Dependabot alerts for lower severities.

## Rollback

Set ACADEMY_PATCH_AUTOMERGE=false to stop automatic merges. Revert the implementation PR or a specific dependency PR through normal branch protection. Redeploy the last good revision. Do not disable security alerts.

References: https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference and https://docs.github.com/en/code-security/tutorials/secure-your-dependencies/automate-dependabot-with-actions .
