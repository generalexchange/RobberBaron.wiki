# License Analysis

> **Status:** RESEARCH / compliance hygiene  
> **As of:** documentation pass 2026-09  
>
> This is **not legal advice**. Always read the `LICENSE` on the exact version you pin. When uncertain, ask counsel.  
> Robber Baron is **not affiliated with Goldman Sachs**. Apache-2.0 permission ≠ trademark permission to imply partnership.

---

## Simple View

Most of Robber Baron’s **planned** scientific stack is expected to be **permissive** (BSD/MIT/Apache-family). That is intentional: it reduces friction for composition and future distribution.

Two anchors are treated as **checked for documentation purposes this pass**:

| Project | License fact used in docs | Habitual source |
|---------|---------------------------|-----------------|
| GS Quant | **Apache-2.0** | github.com/goldmansachs/gs-quant |
| QuantLib | **modified BSD / BSD-3-Clause** | quantlib.org / project LICENSE |

All others: **common licenses noted carefully** + **verify before vendoring.**

---

## Practical View — License families and posture

### Permissive licenses (typical implications)

| Family | Common projects (verify!) | Integration posture |
|--------|---------------------------|---------------------|
| Apache-2.0 | GS Quant, XGBoost, Ray, MLflow, JAX (commonly) | Generally integration-friendly; keep NOTICE/attribution; patent clause literacy helpful |
| MIT | Polars, DuckDB, Optuna, LightGBM (commonly) | Permissive; keep copyright notice |
| BSD-2/3 / BSD-style | NumPy, SciPy, pandas, scikit-learn, PyTorch (commonly), QuantLib | Permissive; retain notices; read exact text |

> **NOTE**
> “BSD-style” is not a single text. NumPy’s license text historically differs in wording from a textbook BSD-3. **Read the file.**

### Copyleft caution

If Robber Baron later considers GPL / LGPL / AGPL dependencies:

| Concern | Action |
|---------|--------|
| Distribution triggers | Assess how RB will be shipped |
| Combination with permissive core | Prefer isolation, dual processes, or avoidance |
| Decision record | Mandatory ADR + counsel if productizing |
| Surprise AGPL in a transitive dep | SBOM scanning (**PLANNED**) |

As of 2026-09, the planned scientific spine is largely permissive—**still verify**, including transitive dependencies.

### Backtesting and misc toolkits

Licenses in the backtesting-framework category **vary widely**. Do not assume MIT/Apache. Record name, version, license file hash before any experiment that might be vendored ([backtesting-frameworks.md](22-open-source/backtesting-frameworks)).

---

## Deep View — Policy intent (PLANNED)

1. **Prefer permissive dependencies** for core engine code.  
2. **Record SBOM** at release time (CycloneDX/SPDX-class artifact).  
3. **No vendoring of proprietary code** scraped from non-OSS sources.  
4. **Attribution files maintained** (`NOTICE`, `THIRD_PARTY_LICENSES`, or equivalent).  
5. **Credential-bearing SaaS SDKs** optional and separated from core analytics.  
6. **Pin versions** in lockfiles; re-check LICENSE on major upgrades.  
7. **Trademark / affiliation hygiene:** using Apache-2.0 GS Quant does **not** grant rights to imply Goldman Sachs partnership or endorsement. Never say “Goldman Sachs-grade.”  
8. **Contributor guidance:** PRs adding deps must state license, link, and why existing stack is insufficient.

---

## Worked examples (hygiene, not counsel)

### Adding QuantLib

- Confirm modified BSD / BSD-3-Clause text on the version pin.  
- Retain copyright.  
- Document selective use (calendars vs full pricing) in an ADR.

### Studying GS Quant

- Apache-2.0 study/use as allowed by license terms.  
- Still forbidden: proprietary materials, secrets, endorsement claims.  
- Architecture lessons documented in [gs-quant-case-study.md](22-open-source/gs-quant-case-study).

### Adding a random GitHub backtester

- Stop. Read LICENSE.  
- If missing/unclear: **do not vendor**.  
- If GPL and RB distribution model conflicts: reject or isolate after counsel.

---

## Verification checklist (per dependency)

- [ ] Upstream repo / package URL recorded  
- [ ] Exact version pinned  
- [ ] `LICENSE` / `NOTICE` read for that version  
- [ ] Attribution plan noted  
- [ ] Transitive deps scanned (when tooling exists)  
- [ ] ADR updated if license family is new to the core  
- [ ] No secrets required to build core  

---

## Trademark / affiliation (again, on purpose)

Open-source copyright licenses and trademark law are different instruments. Robber Baron may study and potentially use Apache-2.0 software **without** becoming a partner, affiliate, or “official” anything.

---

## See also

- [comparison-matrix.md](22-open-source/comparison-matrix)  
- [gs-quant-and-open-source-tradition.md](22-open-source/gs-quant-and-open-source-tradition)  
- [`../19-developer/security.md`](../19-developer/security.md)  
- [`../26-policies/`](../26-policies/)  

---

## References (pointers)

- SPDX license list (OFFICIAL-DOCUMENTATION) — for identifier literacy.  
- Project LICENSE files for GS Quant and QuantLib (primary for those two anchors).  
- Apache Software Foundation / OSI license texts — educational references, not a substitute for the project’s own file.
