# GitHub Actions workflows
Read root AGENTS.md and .github/README.md. The Academy website workflow runs validation before publishing main. The dependency merge workflow runs from the default branch after successful PR CI; it does not check out or execute PR code, consume PR artifacts or bypass protected branches. See [dependency policy](../dependency-policy.md).

The python-validation job discovers independent uv projects and runs their locked quality and security gates. It reports when there are no projects. Deploy requires both website and Python jobs to succeed.
