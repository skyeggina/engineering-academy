# CI validation scripts

Read root AGENTS.md and .github/README.md. These scripts support repository CI and are standard-library-only; they do not require their own Python project. check-python-projects.py discovers tracked independent projects and executes only their declared, locked development tools in the unprivileged CI job. Do not run paid cloud labs or privileged actions in this job. Validate syntax with python3 -m py_compile and exercise against actual projects once available.
