# Git & GitHub Command Reference

## 1. Repository Setup

```bash
# Check Git version
git --version

# Initialize a new local repository (if not cloning)
git init -b main

# Or clone an existing GitHub repository
git clone https://github.com/Sakshamverma0193/FSD-Workshop-I-Experiments.git

# Add remote origin
git remote add origin https://github.com/Sakshamverma0193/FSD-Workshop-I-Experiments.git

# Verify remote URL
git remote -v
```

## 2. Daily Safe Commit & Push Workflow

```bash
# Inspect working tree before staging
git status

# Stage specific experiment files safely (avoid blind git add . when secrets may exist)
git add Experiment-XX-Folder output/Experiment-XX*.png README.md

# Review staged changes before committing
git diff --cached --stat
git diff --cached

# Commit with a clear sequential message
git commit -m "Experiment XX: concise description"

# Push to origin main
git push origin main

# Confirm working tree is clean and remote is synced
git status
```

## 3. Inspection & Verification

```bash
# View compact commit history
git log --oneline -n 15

# Verify no .env or node_modules are tracked
git ls-files | findstr /i "node_modules .env"

# Fetch and pull updates from remote safely
git fetch origin
git pull origin main
```

## 4. Branching Basics

```bash
# List local and remote branches
git branch -a

# Create and switch to a new branch
git checkout -b feature/my-change
```

## 5. Handling Accidentally Committed Secrets

If a password, API key, or real `.env` file is ever committed:

1. **Immediately rotate/revoke** the exposed credential at the provider (e.g., MongoDB Atlas, GitHub token settings).
2. Remove the file from tracking (`git rm --cached .env`) and confirm `.env` is in `.gitignore`.
3. Note that **deleting the file in a later commit does NOT erase it from prior Git history** — coordinate history cleanup only with care and explicit approval.
