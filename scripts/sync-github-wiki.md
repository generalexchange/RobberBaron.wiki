# Syncing `docs/` to the GitHub Wiki

**Product:** Robber Baron  
**Status:** PLANNED publication workflow — scripts are concepts; wiki may not exist yet  
**As of:** documentation pass 2026-09

---

## Purpose

Robber Baron documentation lives in [`docs/`]() inside the main repository. The [GitHub Wiki](https://docs.github.com/en/communities/documenting-your-project-with-wikis/about-wikis) provides a separate, browsable site for readers who prefer wiki navigation.

This document describes a **reproducible, idempotent** sync from `docs/` → wiki, without manual copy-paste.

---

## Prerequisites

| Requirement | Notes |
|-------------|-------|
| Git | 2.30+ |
| GitHub CLI (`gh`) | Optional but recommended for auth |
| Repo admin or wiki write access | Wiki is a separate git remote |
| Clean working tree | Commit or stash before publish |

**Repository (canonical):** `https://github.com/generalexchange/RobberBaron`

---

## Wiki git model

GitHub exposes the wiki as a git repository:

```text
https://github.com/generalexchange/RobberBaron.wiki.git
```

Wiki pages are flat Markdown files (`Page-Name.md`). Subdirectories are **not** supported natively—our sync flattens or prefixes paths.

---

## Mapping strategy

| Source (`docs/`) | Wiki target | Rule |
|------------------|-------------|------|
| `docs/README.md` | `Home.md` | Root index becomes wiki home |
| `docs/NN-topic/file.md` | `NN-topic-file.md` | Replace `/` with `-`; preserve section prefix |
| `docs/NN-topic/README.md` | `NN-topic-Index.md` | Section README → index page |
| Assets (images) | `assets/` | Copy binary files if present |

**Example:**

```text
docs/20-case-studies/black-litterman-case-study.md
  → 20-case-studies-black-litterman-case-study.md
```

Internal links must be rewritten during sync (see script). Relative links like `./foo.md` become wiki page names.

---

## Bash concept script

Save as `docs/scripts/publish-wiki.sh` (concept — not yet in repo unless added):

```bash
#!/usr/bin/env bash
# publish-wiki.sh — sync docs/ to GitHub wiki clone (CONCEPT)
set -euo pipefail

REPO_ROOT="$(git rev-parse --show-toplevel)"
DOCS_DIR="${REPO_ROOT}/docs"
WIKI_DIR="${REPO_ROOT}/.wiki-publish"
WIKI_REMOTE="${WIKI_REMOTE:-https://github.com/generalexchange/RobberBaron.wiki.git}"
DOCS_SHA="$(git -C "${REPO_ROOT}" rev-parse HEAD)"
DOCS_SHORT="$(git -C "${REPO_ROOT}" rev-parse --short HEAD)"

echo "==> Robber Baron docs → wiki publish"
echo "    docs commit: ${DOCS_SHA}"

# Clone or update wiki
if [[ -d "${WIKI_DIR}/.git" ]]; then
  git -C "${WIKI_DIR}" fetch origin
  git -C "${WIKI_DIR}" checkout master 2>/dev/null || git -C "${WIKI_DIR}" checkout main
  git -C "${WIKI_DIR}" pull --rebase
else
  git clone "${WIKI_REMOTE}" "${WIKI_DIR}"
fi

# Clean generated pages (keep .git); preserve manual wiki-only pages if tagged
find "${WIKI_DIR}" -maxdepth 1 -name '*.md' -type f ! -name '_Sidebar.md' ! -name '_Footer.md' -delete

# Copy and rename
while IFS= read -r -d '' src; do
  rel="${src#${DOCS_DIR}/}"
  if [[ "${rel}" == "README.md" ]]; then
    dest="${WIKI_DIR}/Home.md"
  elif [[ "$(basename "${rel}")" == "README.md" ]]; then
    section="$(dirname "${rel}")"
    dest="${WIKI_DIR}/${section//\//-}-Index.md"
  else
    dest="${WIKI_DIR}/${rel//\//-}"
  fi
  cp "${src}" "${dest}"
done < <(find "${DOCS_DIR}" -name '*.md' -type f -print0)

# Provenance footer on Home.md
{
  echo ""
  echo "---"
  echo "*Synced from RobberBaron \`${DOCS_SHORT}\` at $(date -u +%Y-%m-%dT%H:%MZ)*"
} >> "${WIKI_DIR}/Home.md"

# Stage and commit if changed
if git -C "${WIKI_DIR}" diff --quiet && git -C "${WIKI_DIR}" diff --cached --quiet; then
  echo "==> Wiki already up to date."
  exit 0
fi

git -C "${WIKI_DIR}" add -A
git -C "${WIKI_DIR}" commit -m "Sync docs from RobberBaron ${DOCS_SHORT}"
git -C "${WIKI_DIR}" push origin HEAD

echo "==> Wiki published."
```

---

## PowerShell

Windows users: use [`publish-wiki.ps1`](publish-wiki.ps1) — same logic with PowerShell primitives.

---

## Authentication

### HTTPS + `gh`

```bash
gh auth login
gh repo view generalexchange/RobberBaron --json hasWikiEnabled
```

Wiki push uses stored credentials from `gh`.

### SSH

Set `WIKI_REMOTE=git@github.com:generalexchange/RobberBaron.wiki.git`.

---

## Link rewriting (TODO)

Wiki links use page titles, not paths. A full publisher should:

1. Parse Markdown links `[text](path/file)`  
2. Map to wiki page names per mapping table  
3. Leave external URLs unchanged  

The PowerShell script includes a **minimal** rewrite hook; extend before production use.

---

## Sidebar generation (optional)

Create `_Sidebar.md` in the wiki repo with section groupings mirroring [`docs/README.md`](README). Automate in a later pass.

---

## Safety checks

1. **Never sync secrets** — `docs/` must not contain `.env` or credentials ([`../26-policies/security-and-secrets.md`](26-policies/security-and-secrets))  
2. **Contributor attribution** — wiki commits may use General Exchange identity; no AI co-author trailers  
3. **Dry run** — support `-WhatIf` / `--dry-run` before first push  
4. **Manual wiki pages** — prefix with `_manual-` and exclude from delete step if needed

---

## CI integration (PLANNED)

A GitHub Action on `docs/**` changes could:

1. Checkout main repo  
2. Run `publish-wiki.ps1` or bash equivalent with `GITHUB_TOKEN`  
3. Push wiki only when docs commit SHA changes  

Not implemented in this repository yet.

---

## Verification

After publish:

1. Open `https://github.com/generalexchange/RobberBaron/wiki`  
2. Confirm `Home` matches `docs/README.md` (modulo footer)  
3. Spot-check one case study link  
4. Confirm provenance footer shows correct commit SHA

---

## Related

- [`../19-developer/documentation-system.md`](19-developer/documentation-system)  
- [`publish-wiki.ps1`](publish-wiki.ps1)  
- [`../26-policies/contributor-attribution.md`](26-policies/contributor-attribution)
