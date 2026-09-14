# Documentation Quality Control

> **Status:** Binding policy for documentation contributors  
> **Brand:** Robber Baron  
> **Source:** GOD prompt §60 QC checklist  
> **Companions:** [`contributor-attribution.md`](contributor-attribution), [`security-and-secrets.md`](security-and-secrets), [`../00-overview/current-state.md`](00-overview/current-state), [`../19-developer/code-to-documentation-mapping.md`](19-developer/code-to-documentation-mapping)

---

## Executive Summary

Robber Baron's repository is **primarily a research encyclopedia**. Documentation failures—broken links, false **IMPLEMENTED** claims, leaked secrets, or AI co-author pollution—are **product integrity defects** as serious as code bugs will be later.

This page defines the **QC checklist** for markdown docs and points to the automated helper [`../../scripts/validate-docs.ps1`](scripts/validate-docs.ps1).

> **IMPORTANT**  
> Documentation must be **honest**: PLANNED/CONCEPTUAL for engine capabilities; no fabricated performance tables.

---

## QC Checklist (Human Review)

Every substantive doc change should pass:

### 1. Markdown structure

- [ ] Title (`#`) matches filename purpose  
- [ ] Status callout near top (`> **Status:** …`)  
- [ ] Brand line: **Robber Baron**  
- [ ] Executive Summary or Simple View for major pages  
- [ ] Related / References sections with working relative links  
- [ ] Callouts used consistently: **IMPORTANT**, **WARNING**, **PLANNED**, **CONCEPTUAL**  

### 2. Links

- [ ] Relative links preferred (`../section/file.md`)  
- [ ] No broken internal links (run validator)  
- [ ] External URLs fully qualified (`https://…`)  
- [ ] ADR links use correct `./adr/` paths from architecture pages  

### 3. Status honesty

- [ ] **IMPLEMENTED** only when capability exists **in this repo** with evidence  
- [ ] Engine / API / metrics labeled **PLANNED** or **CONCEPTUAL** unless code exists  
- [ ] **EXTERNAL** for Floppydisk, General.exchange, GS Quant reference  
- [ ] No Sharpe tables, backtest scorecards, or latency benchmarks unless from real runs  
- [ ] [`current-state.md`](00-overview/current-state) updated when implementation status flips  

### 4. Secrets & credentials

- [ ] No API keys, tokens, passwords, private keys, or `.env` contents  
- [ ] Placeholders use obvious fake patterns (`YOUR_TOKEN_HERE`) not real-looking strings  
- [ ] No live connection strings in examples  
- [ ] See [`security-and-secrets.md`](security-and-secrets)  

### 5. Contributor attribution

- [ ] No `Co-authored-by: Cursor` or AI tool trailers  
- [ ] No AI listed as Git author or GitHub contributor  
- [ ] Only **General Exchange** / **generalexchange** identity for commits  
- [ ] See [`contributor-attribution.md`](contributor-attribution)  

### 6. Financial & legal claims

- [ ] No investment advice or return guarantees  
- [ ] Research disclaimer spirit ([`research-disclaimer.md`](research-disclaimer))  
- [ ] No false Goldman Sachs affiliation ([`../27-institutional-quant/attribution-policy.md`](27-institutional-quant/attribution-policy))  

### 7. Mathematical & methodological integrity

- [ ] Formulas labeled conceptual when not implemented  
- [ ] Primary literature cited (name/year) — not vague "studies show"  
- [ ] Multiplicity / overfitting methods cross-linked when discussing backtests  
- [ ] Failure modes section on substantial method pages  

### 8. Index maintenance

- [ ] Section `README.md` updated when adding pages  
- [ ] [`quantitative-finance-index.md`](00-overview/quantitative-finance-index) updated for major entries  

---

## Automated Validation (`validate-docs.ps1`)

Run from repository root:

```powershell
.\scripts\validate-docs.ps1
```

Optional report path:

```powershell
.\scripts\validate-docs.ps1 -ReportPath .\docs-validation-report.txt
```

The script (**IMPLEMENTED** as utility script):

| Check | Description |
|-------|-------------|
| Markdown count | Tallies `docs/**/*.md` |
| AI co-author scan | Flags `Co-authored-by:` with Cursor/AI patterns |
| IMPLEMENTED audit | Warns when **IMPLEMENTED** appears outside allowlisted doc-meta contexts and no code directories exist |
| Secret patterns | Heuristic grep for key-like strings (report only—may false positive) |
| Exit code | Non-zero if **errors** found |

> **IMPLEMENTATION NOTE**  
> The validator assists review; it does **not** replace human judgment on status labels.

**Loop prevention:** single pass, no watch mode, no retry loop.

---

## Status Label Reference

| Label | When to use |
|-------|-------------|
| **IMPLEMENTED** | Working code, tests, or config **in repo** |
| **PARTIAL** | Started but incomplete |
| **EXPERIMENTAL** | Prototype quality |
| **PLANNED** | Architectural intent |
| **EXTERNAL** | Outside repo systems |
| **RESEARCH** | Conceptual / methodological |
| **CONCEPTUAL** | Theory without implementation claim |

Documentation index pages may mark themselves **IMPLEMENTED (documentation index)** — distinct from engine **IMPLEMENTED**.

---

## Common Documentation Defects

| Defect | Example | Fix |
|--------|---------|-----|
| **Fiction drift** | "The backtest engine runs nightly" | Change to **PLANNED** |
| **Fake metrics** | Sharpe 2.1 table without run | Delete table |
| **Link rot** | `./missing.md` | Fix or remove |
| **Attribution leak** | `Co-authored-by: Cursor` | Remove before commit |
| **Secret paste** | `sk-live-…` in example | Redact + rotate real key |
| **Duplicate canon** | Full Floppydisk spec in RB contract | Link instead |

---

## Review Workflow (PLANNED CI)

Future pipeline may:

1. Run `validate-docs.ps1` on PR  
2. Block merge on validator **errors**  
3. Require maintainer review for `current-state.md` changes  
4. Wiki sync via [`../scripts/sync-github-wiki.md`](scripts/sync-github-wiki)  

**CI status:** **PLANNED** — script exists; GitHub Action not configured.

---

## Robber Baron Integration (PLANNED)

| Gate | QC rule |
|------|---------|
| Research publish | Artifact docs match archive schema |
| Wiki publish | Links valid post-sync |
| Release notes | No IMPLEMENTED without version tag evidence |
| Marketplace copy | General.exchange pulls disclaimer refs |

---

## Failure Modes

| Failure | Impact |
|---------|--------|
| Skipping QC on "docs only" PR | False capability beliefs |
| Over-trusting validator | Miss contextual IMPLEMENTED abuse |
| Under-trusting validator | Ignore real secret leak |
| AI co-author hooks | Corrupt contributor graph |
| Stale indexes | Navigation dead ends |

---

## Related Pages

- [`contributor-attribution.md`](contributor-attribution)  
- [`security-and-secrets.md`](security-and-secrets)  
- [`../00-overview/philosophy.md`](00-overview/philosophy)  
- [`../15-model-validation/research-integrity.md`](15-model-validation/research-integrity)  
- [`../19-developer/quality-gates.md`](19-developer/quality-gates)  
- [`../../AGENTS.md`](AGENTS)  

---

## References

- Internal: GOD prompt §60; `.cursor/rules/contributor-attribution.mdc`  
- Wiki publication: [`../PUBLICATION.md`](PUBLICATION)

---

## Status Block

| Field | Value |
|-------|-------|
| Brand | Robber Baron |
| Policy status | Binding |
| Validator script | `scripts/validate-docs.ps1` |
| Engine QC gates | PLANNED |

---

*Documentation is the first interface. If it lies, the code never gets a chance to tell the truth.*
