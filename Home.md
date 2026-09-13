# Robber Baron Documentation

**Product:** Robber Baron (two words; identifiers may use `RobberBaron` / `robber_baron`)  
**Tagline:** OBSERVE. LEARN. SIMULATE. EVALUATE.  
**As of:** documentation pass 2026-09  
**Contributor identity:** [generalexchange](https://github.com/generalexchange) / General Exchange only — see [`26-policies/contributor-attribution.md`](26-policies/contributor-attribution)

> **IMPORTANT**  
> This repository is **documentation-first**. There is **no** quant engine source code, **no** APIs, **no** SDKs, and **no** automated tests yet. Architectural diagrams describe **PLANNED** systems unless marked otherwise. See [`00-overview/current-state.md`](00-overview/current-state).

**Ecosystem:** Floppydisk (**EXTERNAL**) → Robber Baron (**PLANNED** engine) → General.exchange (**EXTERNAL**)

**GS Quant note:** Robber Baron studies GS Quant ([Apache-2.0](https://github.com/goldmansachs/gs-quant)) as an architectural reference. **Not** affiliated with or endorsed by Goldman Sachs. Never copy proprietary GS material. Never say “Goldman Sachs-grade.”

Root product README: [`../README.md`](https://github.com/generalexchange/RobberBaron/blob/main/README.md).

---

## Computational loop

```text
DATA → FEATURES → MODELS → FORECASTS → MONTE CARLO → STRATEGIES → RISK → VALIDATION → RESEARCH RESULT
```

```mermaid
flowchart LR
  FD[Floppydisk EXTERNAL]
  subgraph RB [Robber Baron PLANNED]
    FEAT[Features]
    MOD[Models]
    FC[Forecast distributions]
    MC[Monte Carlo]
    ST[Strategies]
    RK[Risk]
    VAL[Validation]
    RR[Research result]
    FEAT --> MOD --> FC --> ST
    FC --> MC --> RK
    ST --> MC
    RK --> VAL --> RR
  end
  GE[General.exchange EXTERNAL]
  FD --> FEAT
  RR --> GE
```

---

## Section index (00–26)

| # | Section | Path | Role |
|---|---------|------|------|
| 00 | Overview | [`00-overview/`](00-overview/README) | What RB is; current state; philosophy |
| 01 | Architecture | [`01-architecture/`](01-architecture/README) | System design + ADRs |
| 02 | Floppydisk | [`02-floppydisk/`](02-floppydisk/README) | Data layer contracts (EXTERNAL) |
| 03 | Market data | [`03-market-data/`](03-market-data/README) | Asset-class data knowledge |
| 04 | Statistics | [`04-statistics/`](04-statistics/README) | Probability & inference |
| 05 | Time series | [`05-time-series/`](05-time-series/README) | TS / vol / regimes |
| 06 | Machine learning | [`06-machine-learning/`](06-machine-learning/README) | Classical & modern ML |
| 07 | Financial ML | [`07-financial-machine-learning/`](07-financial-machine-learning/README) | Leakage, labels, walk-forward |
| 08 | RAG / CAG | [`08-rag-cag/`](08-rag-cag/README) | Context retrieval (non-oracle) |
| 09 | Options | [`09-options/`](09-options/README) | Pricing, greeks, vol surfaces |
| 10 | Strategies | [`10-strategies/`](10-strategies/README) | Structures & selection |
| 11 | Monte Carlo | [`11-monte-carlo/`](11-monte-carlo/README) | Uncertainty engine |
| 12 | Risk | [`12-risk/`](12-risk/README) | VaR/ES, tails, ratios |
| 13 | Portfolio | [`13-portfolio/`](13-portfolio/README) | Construction & exposure |
| 14 | Backtesting | [`14-backtesting/`](14-backtesting/README) | Honest historical simulation |
| 15 | Model validation | [`15-model-validation/`](15-model-validation/README) | Evidence standards |
| 16 | Research | [`16-research/`](16-research/README) | Research ops & artifacts |
| 17 | Strategy marketplace | [`17-strategy-marketplace/`](17-strategy-marketplace/README) | Registries & packaging (**PLANNED**) |
| 18 | Compute economics | [`18-compute-economics/`](18-compute-economics/README) | Metering & settlement themes (**PLANNED**) |
| 19 | Developer | [`19-developer/`](19-developer/README) | **PLANNED** eng conventions (no APIs/tests yet) |
| 20 | Case studies | [`20-case-studies/`](20-case-studies/README) | Narrative failure modes & methods |
| 21 | Literature | [`21-literature/`](21-literature/README) | Surveys & citations |
| 22 | Open source | [`22-open-source/`](22-open-source/README) | Stack, GS Quant study, licenses |
| 23 | Glossary | [`23-glossary/`](23-glossary/README) | Term definitions |
| 24 | References | [`24-references/`](24-references/README) | Bibliography + [`sources.yaml`](24-references/sources.yaml) |
| 25 | Roadmap | [`25-roadmap/`](25-roadmap/README) | Build sequencing |
| 26 | Policies | [`26-policies/`](26-policies/README) | Secrets, brokerage, anti-goals, disclaimer, attribution |

Every section has a `README.md` index.

---

## Reading paths

### Beginners (curious, non-specialist)

1. [`00-overview/what-is-robber-baron.md`](00-overview/what-is-robber-baron)  
2. [`00-overview/philosophy.md`](00-overview/philosophy)  
3. [`00-overview/current-state.md`](00-overview/current-state) — honesty about empty code  
4. [`26-policies/research-disclaimer.md`](26-policies/research-disclaimer)  
5. [`23-glossary/`](23-glossary/README) as needed  
6. One case study: [`20-case-studies/monte-carlo-vs-point-forecast.md`](20-case-studies/monte-carlo-vs-point-forecast)  

### Quants / researchers

1. [`00-overview/research-methodology.md`](00-overview/research-methodology)  
2. [`01-architecture/architecture.md`](01-architecture/architecture)  
3. Domain deep-dives: [`09-options/`](09-options/README), [`11-monte-carlo/`](11-monte-carlo/README), [`12-risk/`](12-risk/README)  
4. Validation: [`14-backtesting/`](14-backtesting/README), [`15-model-validation/`](15-model-validation/README)  
5. [`21-literature/`](21-literature/README) + [`24-references/`](24-references/README)  
6. Integrity case study: [`20-case-studies/the-perfect-backtest.md`](20-case-studies/the-perfect-backtest)  

### ML engineers

1. [`06-machine-learning/`](06-machine-learning/README) → [`07-financial-machine-learning/`](07-financial-machine-learning/README)  
2. ADR-008 / ADR-010 under [`01-architecture/adr/`](01-architecture/adr/README)  
3. [`15-model-validation/`](15-model-validation/README)  
4. [`20-case-studies/ml-vs-simple-model.md`](20-case-studies/ml-vs-simple-model) + [`ml-strategy.md`](20-case-studies/ml-strategy)  
5. Stack: [`22-open-source/`](22-open-source/README) (`NumPy→…→sklearn→Robber Baron`)  

### Developers / systems engineers

1. [`19-developer/getting-started.md`](19-developer/getting-started) (**docs-first; no engine install**)  
2. [`19-developer/implementation-map.md`](19-developer/implementation-map)  
3. [`19-developer/api.md`](19-developer/api) / [`testing.md`](19-developer/testing) — conventions **PLANNED**; runtime **does not exist yet**  
4. [`01-architecture/python-rust-coreml.md`](01-architecture/python-rust-coreml)  
5. [`22-open-source/gs-quant.md`](22-open-source/gs-quant) + [`license-analysis.md`](22-open-source/license-analysis)  
6. [`26-policies/`](26-policies/README) — especially [`contributor-attribution.md`](26-policies/contributor-attribution) and [`security-and-secrets.md`](26-policies/security-and-secrets)  
7. [`25-roadmap/`](25-roadmap/README)  

---

## Status labels

| Label | Meaning |
|-------|---------|
| **IMPLEMENTED** | Working in this repo |
| **PARTIAL** | Incomplete in-repo |
| **EXPERIMENTAL** | Prototype |
| **PLANNED** | Intent |
| **EXTERNAL** | Sibling product |
| **RESEARCH** | Methodology / survey |

Almost all engine capability is **PLANNED** or **RESEARCH** as of 2026-09. Documentation under `docs/` is the primary **IMPLEMENTED** artifact.

---

## Conceptual scientific stack

```text
NumPy → SciPy → pandas / Polars → statsmodels → scikit-learn → Robber Baron
```

Robber Baron should compose mature open source—not reimplement it. See [`22-open-source/comparison-matrix.md`](22-open-source/comparison-matrix).

---

## Policies (must-read)

| Policy | Path |
|--------|------|
| Security & secrets | [`26-policies/security-and-secrets.md`](26-policies/security-and-secrets) |
| Brokerage boundary | [`26-policies/brokerage-boundary.md`](26-policies/brokerage-boundary) |
| Anti-goals | [`26-policies/what-robber-baron-should-not-become.md`](26-policies/what-robber-baron-should-not-become) |
| Research disclaimer | [`26-policies/research-disclaimer.md`](26-policies/research-disclaimer) |
| Contributor attribution | [`26-policies/contributor-attribution.md`](26-policies/contributor-attribution) |

---

*No secrets. No fake benchmarks. No pretend APIs. Documentation home for Robber Baron.*

# OBSERVE. LEARN. SIMULATE. EVALUATE.
