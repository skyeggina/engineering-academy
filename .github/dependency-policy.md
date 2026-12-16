# Dependency management and activation

Weekly Monday version updates for npm, GitHub Actions and each registered uv project. Keep routine patch/minor updates in targeted groups. Routine major version updates are excluded from automatic scheduling; review major upgrades individually in dedicated, manually approved PRs, including existing bot PRs. Dependabot's allow.update-types applies to version updates, not security updates. Security updates and alerts must stay enabled; review them promptly even if a major upgrade is required. Do not close a security PR simply to reduce PR count.

## Routine update groups

| Group | Updates | Review |
| --- | --- | --- |
| astro-framework | Astro, @astrojs/* and @expressive-code/* minor/patch | Manual |
| low-risk-patches | Fontsource Inter, JetBrains Mono and Simple Icons patches only | Existing guarded eligibility rules |
| npm-routine | Remaining npm minor/patch updates | Manual |
| actions-routine | GitHub Actions minor/patch updates | Manual |
| python-routine | Minor/patch updates per registered uv project | Manual |

Dependabot uses the first matching group, so keep the framework and allowlisted patch groups ahead of the npm catch-all. Every group applies only to version updates; do not group or delay urgent security updates through these rules. Cap routine open PRs at three for npm and one for GitHub Actions or each future uv project. These are version-update limits, not a cap on security PRs or all repository PRs. A major-only action reference such as @v4 may not produce minor/patch PRs. Maintain major upgrades through explicit compatibility review and a dedicated PR.

Existing PRs #9–#14 are not closed or merged by this change. Dependabot may reconcile old routine PRs after the new configuration reaches main. Review their security context and release notes before deciding whether to keep, replace or close them. Major upgrades of deployment actions need deployment-path validation, not just PR checks.

## Python dependency standard

New Python projects use uv with an independent pyproject.toml, uv.lock and .python-version, plus locked Ruff, Pytest, Pyright and pip-audit dev dependencies. Python 3.12 is the initial teaching default; choose another supported version when a lab requires it. Add the actual project directory under a weekly uv Dependabot entry with the python-routine group and one routine open PR limit in the same PR. There are no tracked Python project manifests at the time this policy is introduced, so the configuration documents an example rather than scheduling updates against nonexistent directories. All Python dependency PRs require review; the existing auto-merge allowlist is npm-only.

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
