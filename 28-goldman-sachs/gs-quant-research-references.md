# GS Quant — Research References & Citation Hygiene

> **Status:** RESEARCH / EXTERNAL  
> **As of:** documentation pass 2026-09  
> **Affiliation:** Robber Baron is **not** affiliated with or endorsed by Goldman Sachs.

---

## Simple View

This page collects **public** pointers useful when studying GS Quant and Goldman Sachs quantitative research history. It is **not** a bibliography of proprietary internal systems. Every citation here must be distinguishable as:

1. **Historical GS research** (papers, famous models)  
2. **Public GS Quant OSS** (GitHub, PyPI, public docs)  
3. **Robber Baron planned work** (not implemented)

Mixing these categories causes **false feature attribution**.

---

## Practical View

### Primary external sources (verify live)

| Source | URL | Use |
|--------|-----|-----|
| GS Quant GitHub | https://github.com/goldmansachs/gs-quant | Code, LICENSE, layout |
| GS Quant PyPI | https://pypi.org/project/gs-quant/ | Release artifacts |
| Apache-2.0 text | https://www.apache.org/licenses/LICENSE-2.0 | Compliance |
| QuantLib | https://www.quantlib.org | Comparison pricer |
| Robber Baron OSS cards | [`../22-open-source/gs-quant.md`](22-open-source/gs-quant) | Policy summary |

> Re-verify LICENSE and version pins before implementation ADRs.

### Citation hygiene rules

| Rule | Example violation |
|------|-------------------|
| Tag source class | "BL paper" cited as "gs-quant function" |
| No proprietary PDFs in repo | Internal GS training decks |
| Distinguish author vs trademark | "Goldman Sachs proves RB" |
| Prefer DOI/arXiv for papers | Broken blog links only |
| Mark RB status | Calling PLANNED features IMPLEMENTED |

### Historical Goldman Sachs quantitative research (selected)

These influenced industry practice; **implementation in gs-quant OSS requires separate verification**.

| Topic | Key public reference | Class |
|-------|---------------------|-------|
| Black-Litterman | Black &amp; Litterman (1992), *Financial Analysts Journal* | **HISTORICAL** |
| Risk models (industry context) | Various BARRA/factor literature | **EXTERNAL** |
| Derivatives modeling | Industry texts (Hull; Glasserman) | **EXTERNAL** |
| Reg VAR / risk reporting | Regulatory docs (BCBS) | **EXTERNAL** |

Deep narrative: [goldman-sachs-quantitative-research-case-study.md](goldman-sachs-quantitative-research-case-study).

### Open-source ecosystem references

| Project | License (verify) | Relation to GS Quant study |
|---------|------------------|----------------------------|
| NumPy | BSD | Foundation |
| pandas | BSD | Data frames |
| SciPy | BSD | Stats / optimization |
| statsmodels | BSD | Econometrics |
| scikit-learn | BSD | ML |
| QuantLib | BSD | Pricing reference |
| MLflow | Apache-2.0 | Tracking patterns |

See [`../22-open-source/README.md`](22-open-source/README) and [`../24-references/books.md`](24-references/books).

### Financial ML &amp; validation (Robber Baron native)

| Reference | Relevance |
|-----------|-----------|
| López de Prado (2018), *Advances in Financial Machine Learning* | Leakage, meta-labeling, validation |
| Bailey &amp; López de Prado, deflated Sharpe | Multiple testing |
| Harvey, Liu, Zhu — ... and the Cross-Section of Expected Returns | Factor mining skepticism |

[`../21-literature/foundational-papers.md`](21-literature/foundational-papers)

### Monte Carlo &amp; simulation

| Reference | Relevance |
|-----------|-----------|
| Glasserman (2003), *Monte Carlo Methods in Financial Engineering* | Path simulation |
| Boyle, Broadie, Glasserman — deep pricing MC | Options |
| Jäckel — *Monte Carlo Methods in Finance* | Implementation |

[`../11-monte-carlo/monte-carlo-overview.md`](11-monte-carlo/monte-carlo-overview)

---

## Deep View

### Attribution lattice

```mermaid
flowchart TB
  H[HISTORICAL GS research papers]
  O[OSS gs-quant package features]
  R[Robber Baron PLANNED implementation]
  H -. influences ideas .-> O
  H -. influences ideas .-> R
  O -. study only .-> R
```

**Forbidden edge:** `H → R` labeled IMPLEMENTED without code proof.

### Reading GS Quant public examples scientifically

When reading upstream notebooks:

| Question | Why |
|----------|-----|
| Does this cell need credentials? | Platform vs OSS |
| What as-of date? | PIT integrity |
| What measure P vs Q? | Interpretation |
| Is performance headline or illustration? | Avoid fake benchmarks |
| What pin version? | Reproducibility |

Document answers in personal study notes—not proprietary screenshots in repo.

### Suggested reading order for new contributors

1. [`../22-open-source/gs-quant.md`](22-open-source/gs-quant)  
2. [gs-quant-overview.md](gs-quant-overview)  
3. [gs-quant-architecture.md](gs-quant-architecture)  
4. Domain page matching interest  
5. [gs-quant-vs-robber-baron.md](gs-quant-vs-robber-baron)  
6. [`../00-overview/philosophy.md`](00-overview/philosophy)  

### Maintaining [`../24-references/sources.yaml`](24-references/sources.yaml)

When adding GS-related sources to the bibliography:

```yaml
# Illustrative fields — follow repo schema
- id: gs-quant-repo
  type: software
  title: GS Quant
  url: https://github.com/goldmansachs/gs-quant
  license: Apache-2.0
  affiliation_note: EXTERNAL; not RB endorsement
```

---

## Robber Baron literature cross-links

| RB section | Topic |
|------------|-------|
| [`../09-options/`](09-options/) | Pricing &amp; greeks |
| [`../12-risk/`](12-risk/) | Risk measures |
| [`../13-portfolio/`](13-portfolio/) | Optimization |
| [`../14-backtesting/`](14-backtesting/) | Historical simulation |
| [`../15-model-validation/`](15-model-validation/) | Evidence standards |
| [`../21-literature/`](21-literature/) | Surveys |

---

## What not to cite as Robber Baron evidence

| Source | Reason |
|--------|--------|
| Marquee marketing pages | Platform, not RB |
| Proprietary GS research PDFs | Not licensed for redistribution |
| Random quant blogs claiming GS secrets | Unverified |
| GS Quant example Sharpe ratios | Not RB validation |

---

## See also

- [goldman-sachs-quantitative-research-case-study.md](goldman-sachs-quantitative-research-case-study)  
- [gs-quant-attribution-and-licensing.md](gs-quant-attribution-and-licensing)  
- [`../24-references/websites.md`](24-references/websites)  
- [`../22-open-source/license-analysis.md`](22-open-source/license-analysis)
