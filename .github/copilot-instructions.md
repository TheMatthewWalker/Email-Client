<!-- .github/copilot-instructions.md - guidance for AI coding agents -->
# Copilot instructions for this repository

This repository currently contains only a short `README.md` that identifies the project as a simple desktop email client. There is no source tree or build manifest present. The instructions below tell an AI coding agent how to quickly become productive, what to look for, and how to behave when key artifacts are missing.

1. Repository overview
- **Purpose:** The repo is named `Email-Client` and `README.md` states it's a "simple desktop app that works as an email client." No source files were found at the time of analysis; start by confirming what language/framework is intended.

2. First actions (what to run immediately)
- **List files:** Run `dir -Force` (PowerShell) or `git status --porcelain` to confirm the current tree and any untracked files.
- **Search manifests:** Look for `package.json`, `pyproject.toml`, `requirements.txt`, `setup.py`, `Cargo.toml`, `go.mod`, `pom.xml`, or an `electron/` or `src/` folder.
- **Open README:** Inspect `README.md` for project hints (already done). If README lacks detail, ask the repo owner what stack to use.

3. If source files exist (how to proceed)
- **JavaScript / Electron:** If `package.json` exists and references `electron`, run `npm install` then `npm start`. Look for `main`/`electron` entries under `scripts` in `package.json`.
- **Python GUI:** If `requirements.txt` or `pyproject.toml` exists, create a venv and install dependencies (`python -m venv .venv; .\\.venv\\Scripts\\Activate; pip install -r requirements.txt`) and search for `main.py` or `app.py` to run.
- **Cross-platform desktop frameworks:** If you find `src/` with `main.rs`, `main.go`, or `Main.java`, follow the language-specific build commands in the manifest.

4. Project-specific conventions and patterns
- **Minimal repo:** Treat this project as an intentionally minimal starter — prefer small, isolated changes and request confirmation before scaffolding large features.
- **Ask before guessing architecture:** Because no source files were found, do not assume Electron, Python, or any framework without explicit evidence. Always ask the user to confirm the intended stack before generating scaffolding.

5. Pull-request / change guidance for AI patches
- **Small, self-contained commits:** Create focused edits that add one feature or scaffold at a time (e.g., add `src/` with an initial `main` file and a `README` update).
- **Describe assumptions:** When adding scaffolding, include a `CHANGELOG` or commit message describing the assumptions (language, framework, entry point).

6. Testing and debugging hints
- **No tests present:** If no test runner is detected, add a minimal test harness only after confirming the language/runtime.
- **Debugging:** Recommend running the app locally in the appropriate runtime (Node/Python/etc.) and provide clear run commands in the repo `README.md`.

7. Helpful queries to ask the repository owner
- Which language/framework is intended (Electron, PyQt, Tauri, Flutter, etc.)?
- Should I scaffold a minimal runnable prototype, or will you add the source files and project manifests yourself?

8. Merge behavior (if `.github/copilot-instructions.md` already exists)
- Preserve any existing prose that documents non-obvious project conventions.
- Add only targeted clarifications (what to look for, how to run tools) and include an edit header explaining when the file was updated.

9. Files to reference while working
- `README.md` — project summary (present)
- look for: `package.json`, `requirements.txt`, `pyproject.toml`, `src/`, `app/`, `main.py`, `index.html`, `electron/`

If anything here is unclear or you want a different style (more prescriptive scaffolding, or an opinionated generator for a specific framework), tell me which stack to use and I'll update this file accordingly.
