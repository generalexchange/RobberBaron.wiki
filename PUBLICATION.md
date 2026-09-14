# Publication Model — Three Separate Systems

> **Status:** **IMPLEMENTED** (documentation + scripts)  
> **As of:** 2026-09

Robber Baron documentation lives in **three independent publication channels**. They share content themes but **not** a single deployment pipeline. Treat each as its own system with its own source, build, and failure modes.

---

## 1. `docs/` — Source of truth

| Property | Value |
|----------|-------|
| Location | `docs/` in the main RobberBaron repository |
| Role | Authoritative research encyclopedia |
| Edit here | Yes — all substantive changes start here |
| Git remote | `generalexchange/RobberBaron` (branch `main`) |

**Rules**

- Every page should carry honest status labels (**IMPLEMENTED**, **PLANNED**, **EXTERNAL**, etc.).
- Internal links use relative paths (`./section/page.md`).
- No secrets, no fake benchmarks, no pretend APIs.

The root [`README.md`](README) and [`docs/README.md`](README) are navigation entry points, not substitutes for section depth.

---

## 2. GitHub Pages — Live public site

| Property | Value |
|----------|-------|
| URL | [generalexchange.github.io/RobberBaron](https://generalexchange.github.io/RobberBaron/) |
| Source branch | `main` |
| Source path | `/docs` |
| Build | GitHub-managed Jekyll (legacy build type) |

**Relationship to `docs/`**

- Pages renders **directly from the main repo `docs/` folder** on push to `main`.
- There is **no** separate Pages-only copy in this repository.
- Wiki sync does **not** update Pages; merging to `main` does.

**When to use Pages**

- Public reading experience with stable URLs under `github.io`.
- Sharing links that do not require the GitHub wiki UI.

**Verify**

```powershell
.\scripts\publish-wiki.ps1 -Verify
```

Or:

```powershell
gh api repos/generalexchange/RobberBaron/pages
```

---

## 3. GitHub Wiki — GitHub-native mirror

| Property | Value |
|----------|-------|
| URL | [github.com/generalexchange/RobberBaron/wiki](https://github.com/generalexchange/RobberBaron/wiki) |
| Git remote | `git@github.com:generalexchange/RobberBaron.wiki.git` |
| Local clone | `%USERPROFILE%\OneDrive\Desktop\RobberBaron.wiki` |
| Branch | `master` |

**Relationship to `docs/`**

- Wiki is a **mirror**, not the source of truth.
- Content is copied from `docs/` by `scripts/publish-wiki.ps1`.
- `docs/README.md` becomes wiki `Home.md`.
- `_Sidebar.md` is generated with section links (00–26).
- Relative `./` links are rewritten for wiki paths.

**When to use Wiki**

- GitHub-native navigation (sidebar, wiki search, in-repo discovery).
- Contributors who prefer editing in the wiki UI *(discouraged for bulk edits — sync from `docs/` instead)*.

**Sync / publish**

```powershell
# Diagnose (safe — no writes, no push loop)
.\scripts\publish-wiki.ps1 -Status

# Preview
.\scripts\publish-wiki.ps1 -DryRun

# Copy + local commit
.\scripts\publish-wiki.ps1 -Sync

# Sync + ONE push attempt (exit 2 if wiki not initialized — do not retry in a loop)
.\scripts\publish-wiki.ps1 -Publish
```

Full recovery report: [`ROBBER_BARON_GITHUB_RECOVERY_REPORT.md`](ROBBER_BARON_GITHUB_RECOVERY_REPORT).

See [`WIKI_INITIALIZATION_REQUIRED.md`](WIKI_INITIALIZATION_REQUIRED) if the wiki git remote is not yet initialized.

---

## Comparison

| Aspect | `docs/` | GitHub Pages | GitHub Wiki |
|--------|---------|--------------|-------------|
| Source of truth | **Yes** | No (reads `docs/`) | No (mirror) |
| Updated by | Direct git commits to `main` | Push to `main` | `publish-wiki.ps1` push |
| Local path | `RobberBaron-1/docs/` | *(none — built on GitHub)* | `Desktop/RobberBaron.wiki/` |
| Link format | `./path/file.md` | Same as `docs/` | Rewritten wiki paths |
| Sidebar | `docs/README.md` index | Jekyll theme nav | `_Sidebar.md` |

---

## Operational checklist

1. **Edit** in `docs/`.
2. **Commit** to `main` → updates GitHub Pages automatically.
3. **Sync wiki** when you want the mirror current:

   ```powershell
   .\scripts\publish-wiki.ps1 -Publish
   ```

4. **Verify** both surfaces:

   ```powershell
   .\scripts\publish-wiki.ps1 -Verify
   ```

---

## Security

- Publication scripts use SSH key `id_ed25519_generalexchange` — never log key material or tokens.
- Do not store credentials in wiki clones or `docs/`.

---

*Three systems. One encyclopedia. Edit `docs/` first.*
