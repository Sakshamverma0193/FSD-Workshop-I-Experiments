# Experiment 10: Version Control and GitHub Submission

- **Course Outcome:** CO5
- **Knowledge Level:** K6 (Create)
- **Curriculum Exp. No.:** 10

## Aim / Problem Statement

Push the MongoDB and Express project (and all sequential workshop experiments) to GitHub with a proper `README.md`, `.gitignore`, and clean folder structure without exposing secrets.

## Objectives

- Explain **repository**, **commit**, **branch**, **remote**, **push**, and **pull**.
- Manage a local Git repository linked to GitHub.
- Exclude `node_modules/` and `.env` files using `.gitignore`.
- Maintain clean README documentation and sequential experiment-by-experiment commit history.

## Core Git Concepts

- **Repository:** Tracked project directory containing source files and the `.git/` history database.
- **Commit:** Immutable snapshot of staged changes with a unique hash, author, timestamp, and message.
- **Branch:** Movable pointer to a commit lineage (default branch here: `main`).
- **Remote:** Named reference to a hosted repository URL (`origin` → `https://github.com/Sakshamverma0193/FSD-Workshop-I-Experiments.git`).
- **Push:** Uploads local commits to the remote branch (`git push origin main`).
- **Pull:** Downloads and integrates commits from the remote branch (`git pull origin main`).

## Repository Details

- **Remote URL:** `https://github.com/Sakshamverma0193/FSD-Workshop-I-Experiments.git`
- **Default Branch:** `main`
- **Commit Convention:** `Experiment XX: concise description`

## Files and Folder Explanation

- `git-commands.md` — Reference sheet of essential Git setup, commit, verification, and security recovery commands.
- `.gitignore` — Example `.gitignore` matching the root repository `.gitignore`.
- `README.md` — Documentation for Experiment 10.

## Security Rules Enforced

- `.gitignore` excludes `node_modules/`, `.env`, `.env.*` (except `!.env.example`), `dist/`, `build/`, `coverage/`, `.DS_Store`, and `Thumbs.db`.
- Only `.env.example` placeholder files are committed.
- Tracked files are audited with `git ls-files` to confirm no real `.env` or `node_modules` directory is tracked.

## Actual Verification Performed

- **Environment:** Windows PowerShell, Git `2.51.1.windows.1`
- **Checks Executed:**
  - `git remote -v` confirmed `origin` points to `https://github.com/Sakshamverma0193/FSD-Workshop-I-Experiments.git`.
  - `git log --oneline -n 12` confirmed clean sequential commits for Experiments 01–09 (with Exp 10–12 following sequentially).
  - `git ls-files` confirmed zero tracked `node_modules/` paths and zero real `.env` files (only `.env.example`).
  - `git push origin main` verified successful pushes after every experiment.
- **Status:** Verified.

## Output Screenshot

- [`../output/Experiment-10.png`](../output/Experiment-10.png)

## Common Errors and Troubleshooting

- **Push rejected (`non-fast-forward`)**: Run `git fetch origin` and reconcile remote changes safely; do **not** force-push over shared/existing commits.
- **Authentication failure**: Sign in through Git Credential Manager (never paste passwords or personal access tokens into source files or chat).
- **Accidentally committed `.env`**: Rotate/revoke the exposed secret immediately — deleting it in a later commit does not erase it from Git history.

## Result

The repository is properly structured, documented, protected by `.gitignore`, and pushed sequentially to GitHub (`origin/main`) with verified commit history and zero tracked secrets or `node_modules/` files.

## Viva Preparation

1. **What is the difference between `git fetch` and `git pull`?**  
   `git fetch` downloads remote commits without modifying your working branch; `git pull` fetches and immediately merges/rebases them into your current branch.
2. **Why is `git diff --cached` useful before committing?**  
   It lets you inspect exact staged changes line by line to catch accidental edits, debug logs, or secrets before recording them in Git history.
3. **What does `!.env.example` mean in `.gitignore`?**  
   It negates the `.env.*` ignore rule so `.env.example` (containing safe placeholders only) remains tracked while real `.env` files stay ignored.
4. **Does removing a committed secret in a new commit make it safe?**  
   No. Prior commits still contain the secret in Git history; you must rotate/revoke the credential immediately.
