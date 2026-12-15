# AGENTS.md

## General rules

- English is the primary language in all code.
- Respond to the user in their language.
- Before editing a file, understand its format/pattern to keep content consistent.
- When you see a diff of a `.md` file in another language, rewrite it in English.

## Documentation

- `.harness/`: directory containing AI-generated documentation files.
- `.harness/learn/*.md`: contains step-by-step lessons recorded by the user or requested by the user, numbered sequentially as `nn-*.md` before each new file.

## Agent skills

- **Issue tracker**: Issues are tracked in GitHub Issues (`gh` CLI). See `docs/agents/issue-tracker.md`.
- **Triage labels**: Default five-role triage vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.
- **Domain docs**: Single-context layout. See `docs/agents/domain.md`.
