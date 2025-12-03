# Spell Check Pre-Commit Hook – Questions (Round 1)

Please answer directly in this file under each question. You can modify or expand as needed.

---

## 1. Target repository and language(s)
1.1 Where will this pre-commit hook be used first?
- a) A single repo you’re working in now
- b) Multiple repos you control
- c) A template/boilerplate for future projects
- d) Not sure yet

1.2 What are the primary languages / file types in the repo(s)?
- a) Mostly Markdown / docs
- b) Mostly code (e.g., Python/TS/Go) with some docs
- c) Mixed monorepo with many languages
- d) Other (describe)

---

## 2. What should be spell-checked?
2.1 Which content should the hook analyze? (select all that apply)
- a) Only changed lines in staged files
- b) Entire staged files
- c) Only documentation files (e.g., `.md`, `.rst`)
- d) Documentation + comments in source code
- e) All text-like files (md, txt, json, yaml, etc.)

2.2 File types to definitely include (list extensions or glob patterns):

2.3 File types to definitely exclude (e.g., `package-lock.json`, minified files, build artifacts):

---

## 3. Developer experience and strictness
3.1 What should happen on a spelling error?
- a) Fail the commit with a clear error message
- b) Show a warning but still allow the commit
- c) Configurable via a setting (default: fail)

3.2 How strict should the default dictionary be?
- a) Very strict (few unknown words allowed)
- b) Balanced (common tech words allowed via default allowlist)
- c) Relaxed (fail only on obvious typos)

3.3 Should we support an allowlist/ignore list of words?
- a) Yes, a project-level config file (e.g., `.spellignore` or similar)
- b) Yes, but stored inside an existing config (e.g., `pyproject.toml`, `package.json`)
- c) Not needed initially

---

## 4. Tooling and implementation preferences
4.1 What ecosystem should the hook integrate with first?
- a) `pre-commit` framework (Python)
- b) `husky` / npm scripts (JavaScript/TypeScript)
- c) Plain git hook scripts (`.git/hooks/pre-commit`)
- d) Other (describe)

4.2 Implementation tech for the spell checker itself:
- a) Python CLI (e.g., using `codespell`, `pyspellchecker`, or similar)
- b) Node.js CLI (e.g., using `cspell` or similar)
- c) Shell wrapper around an existing system tool
- d) No preference

4.3 Runtime constraints:
- a) Must be very fast (< 1s for typical small commits)
- b) A bit slower is OK for better accuracy
- c) Speed not critical

---

## 5. Configuration and customization
5.1 How should developers configure the hook behavior?
- a) Dedicated config file (e.g., `.spellcheckrc.{json,yaml}`)
- b) Section in an existing config file
- c) Minimal/no configuration (opinionated defaults)

5.2 Do you want per-directory or per-language config overrides?
- a) Yes, per-directory
- b) Yes, per-language/file-type
- c) No, one config for the whole repo

---

## 6. Output format and UX
6.1 What output style do you prefer on failure?
- a) Simple list: `file:line:col – word – suggestion`
- b) Pretty-printed table
- c) Git-style diff with highlights
- d) Minimal output, just counts and how to see more

6.2 Should we provide suggestions for corrections?
- a) Yes, show top suggestions
- b) No, just show the misspelled words
- c) Configurable

6.3 Should the hook provide a quick way to add words to the allowlist from the CLI?
- a) Yes, e.g., `--add-word` or interactive prompt
- b) No, manual editing only

---

## 7. Scope, rollout, and non-goals
7.1 Initial scope for the first iteration:
- a) Only docs (`*.md`, `*.txt`) in one repo
- b) Docs + comments in code in one repo
- c) Reusable hook package for multiple repos
- d) Other (describe)

7.2 Are there cases we explicitly do *not* want to support in v1?
- Examples: binary files, generated files, large vendored directories, etc.

7.3 Any CI integration expectations for v1?
- a) Local pre-commit only
- b) Also a CI job to enforce spell-check on PRs
- c) CI only (no local hook required)

---

## 8. Success criteria
8.1 How will you know this feature is successful in your workflow?
- a) Fewer obvious typos making it to `main`
- b) Developers use it without frequently bypassing it
- c) Easy onboarding (1–2 commands to enable)
- d) Other (describe)

8.2 Anything else important for v1 that hasn’t been covered above?

---

When you’re done answering, let me know and I’ll use your responses to draft the full spec for the spell check pre-commit hook.
