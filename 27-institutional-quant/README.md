# Institutional Quantitative Finance

> **Section:** 27 — Institutional Quant  
> **Status:** RESEARCH / PLANNED documentation  
> **Brand:** Robber Baron (two words)  
> **As of:** documentation pass 2026-09  
> **Implementation:** No quant engine code exists in this repository. All models below are **CONCEPTUAL**, **PLANNED**, or **EXTERNAL REFERENCE** unless explicitly labeled otherwise.

---

## Executive Summary

Section 27 catalogs **institutional-grade quantitative finance models, methodologies, and infrastructure patterns** that Robber Baron intends to study, document, and eventually integrate under strict validation discipline. This section is a **research library**, not a claim that Robber Baron implements these models today.

**Ecosystem context:**

```text
Floppydisk (EXTERNAL) → Robber Baron (PLANNED) → General.exchange (EXTERNAL)
```

> **IMPORTANT**  
> Robber Baron is **not** affiliated with Goldman Sachs or any investment bank. GS Quant is studied as an **EXTERNAL REFERENCE** ([`../22-open-source/gs-quant.md`](22-open-source/gs-quant)). See [`attribution-policy.md`](attribution-policy).

---

## Why It Matters

Institutional quant finance spans portfolio optimization, derivatives pricing, market microstructure, credit risk, fixed income, execution, and ML/RL research. Robber Baron’s planned engine must:

1. **Know what exists** — canonical models, assumptions, and failure modes.
2. **Know what it does not own** — vendor data, bank IP, unverified folklore.
3. **Compose honestly** — reuse open-source and published methods; label status.
4. **Validate before trading narratives** — no fake Sharpe ratios or backtests.

This section bridges [`../09-options/`](09-options/), [`../12-risk/`](12-risk/), [`../13-portfolio/`](13-portfolio/), and [`../14-backtesting/`](14-backtesting/) with institutional model literacy.

**Extended institutional mechanics** (ETF plumbing, XVA, FRTB, market-making formulas, governance): [`../29-advanced-institutional/`](29-advanced-institutional/).

---

## Institutional Model Taxonomy

```mermaid
flowchart TB
  subgraph Data["Data & Time"]
    TL[temporal-correctness.md]
    DL[data-lineage.md]
  end

  subgraph Portfolio["Portfolio & Optimization"]
    BL[black-litterman.md]
    OQF[optimization-quant-finance.md]
    SA[statistical-arbitrage.md]
  end

  subgraph Vol["Volatility & Options"]
    HM[heston-model.md]
    SB[sabr-model.md]
    DP[dupire-local-volatility.md]
    SV[svi-volatility-surface.md]
    MJ[merton-jump-diffusion.md]
  end

  subgraph Risk["Risk & Credit"]
    RM[riskmetrics-ewma.md]
    LG[li-gaussian-copula.md]
    MS[merton-structural-credit.md]
  end

  subgraph FI["Fixed Income"]
    FI2[fixed-income-models.md]
  end

  subgraph Micro["Market Microstructure"]
    KL[kyle-lambda.md]
    GM[glosten-milgrom.md]
    AC[almgren-chriss.md]
  end

  subgraph TS["Time Series & Mean Reversion"]
    OU[ornstein-uhlenbeck.md]
  end

  subgraph ML["ML / RL / Causality"]
    GR[gordon-ritter.md]
    CI[causal-inference.md]
  end

  subgraph Infra["Infrastructure"]
    NM[numerical-methods.md]
    QS[quantitative-stack.md]
    FI3[formula-index.md]
    IMM[institutional-model-map.md]
  end

  subgraph Research["Research Case Studies"]
    MC[memecoin-extreme-behavior.md]
  end

  Data --> Portfolio
  Data --> Vol
  Data --> Risk
  Portfolio --> OQF
  Vol --> HM
  Risk --> RM
  Micro --> AC
```

See also: [`institutional-model-map.md`](institutional-model-map) for a detailed visual taxonomy.

---

## Section Index

### Policies & Infrastructure

| Document | Description |
|----------|-------------|
| [`attribution-policy.md`](attribution-policy) | GS / institutional attribution rules |
| [`quantitative-stack.md`](quantitative-stack) | Nine-level computational stack |
| [`temporal-correctness.md`](temporal-correctness) | Event, ingestion, availability, revision time |
| [`data-lineage.md`](data-lineage) | Provenance and lineage requirements |
| [`numerical-methods.md`](numerical-methods) | PDE, Monte Carlo, optimization numerics |
| [`formula-index.md`](formula-index) | Master formula index |
| [`institutional-model-map.md`](institutional-model-map) | Visual model taxonomy |

### Portfolio & Optimization

| Document | Description |
|----------|-------------|
| [`black-litterman.md`](black-litterman) | Equilibrium + views portfolio optimization |
| [`optimization-quant-finance.md`](optimization-quant-finance) | QP, conic, robust, transaction costs |
| [`statistical-arbitrage.md`](statistical-arbitrage) | Pairs, cointegration, stat-arb pipelines |

### Volatility & Derivatives

| Document | Description |
|----------|-------------|
| [`heston-model.md`](heston-model) | Stochastic volatility SDEs |
| [`sabr-model.md`](sabr-model) | SABR smile parameterization |
| [`dupire-local-volatility.md`](dupire-local-volatility) | Local vol from surface |
| [`svi-volatility-surface.md`](svi-volatility-surface) | SVI arbitrage-aware surfaces |
| [`merton-jump-diffusion.md`](merton-jump-diffusion) | Jump-diffusion vs BS/Heston |

### Risk & Credit

| Document | Description |
|----------|-------------|
| [`riskmetrics-ewma.md`](riskmetrics-ewma) | EWMA volatility, parametric VaR |
| [`li-gaussian-copula.md`](li-gaussian-copula) | Gaussian copula credit models |
| [`merton-structural-credit.md`](merton-structural-credit) | Structural default models |

### Fixed Income

| Document | Description |
|----------|-------------|
| [`fixed-income-models.md`](fixed-income-models) | HJM, LMM, short-rate, curve fitting |

### Market Microstructure & Execution

| Document | Description |
|----------|-------------|
| [`kyle-lambda.md`](kyle-lambda) | Kyle (1985) informed trading |
| [`glosten-milgrom.md`](glosten-milgrom) | Bid-ask spread, adverse selection |
| [`almgren-chriss.md`](almgren-chriss) | Optimal execution under impact |

### Time Series

| Document | Description |
|----------|-------------|
| [`ornstein-uhlenbeck.md`](ornstein-uhlenbeck) | Mean reversion, half-life, pairs |

### ML / RL / Causality

| Document | Description |
|----------|-------------|
| [`gordon-ritter.md`](gordon-ritter) | ML/RL in institutional quant (sourced) |
| [`causal-inference.md`](causal-inference) | Causal methods vs prediction |

### Research Case Studies

| Document | Description |
|----------|-------------|
| [`memecoin-extreme-behavior.md`](memecoin-extreme-behavior) | Extreme behavior research (no promotion) |

---

## Cross-Links to Other Sections

| Section | Relevance |
|---------|-----------|
| [`../09-options/`](09-options/) | Greeks, surfaces, calibration |
| [`../11-monte-carlo/`](11-monte-carlo/) | Path simulation, GBM |
| [`../12-risk/`](12-risk/) | VaR, ES, stress |
| [`../13-portfolio/`](13-portfolio/) | Construction, factors |
| [`../14-backtesting/`](14-backtesting/) | Honest simulation |
| [`../15-model-validation/`](15-model-validation/) | Validation standards |
| [`../02-floppydisk/`](02-floppydisk/) | Data layer (EXTERNAL) |
| [`../22-open-source/gs-quant.md`](22-open-source/gs-quant) | GS Quant reference |

---

## Status Labels (Section 27)

| Label | Meaning in this section |
|-------|-------------------------|
| **IMPLEMENTED** | Documentation page exists (not engine code) |
| **CONCEPTUAL** | Model described for research literacy |
| **PLANNED** | Intended Robber Baron integration |
| **EXTERNAL REFERENCE** | Third-party product, paper, or toolkit |
| **RESEARCH NOTE** | Open question or literature survey |

> **WARNING**  
> Nothing in Section 27 constitutes investment advice, trading recommendations, or performance claims.

---

## Reading Paths

### Portfolio researcher

1. [`black-litterman.md`](black-litterman)  
2. [`optimization-quant-finance.md`](optimization-quant-finance)  
3. [`../13-portfolio/portfolio-construction.md`](13-portfolio/portfolio-construction)  
4. [`../15-model-validation/`](15-model-validation/)

### Derivatives / vol researcher

1. [`heston-model.md`](heston-model)  
2. [`sabr-model.md`](sabr-model) + [`svi-volatility-surface.md`](svi-volatility-surface)  
3. [`../09-options/volatility-surface.md`](09-options/volatility-surface)  
4. [`dupire-local-volatility.md`](dupire-local-volatility)

### Risk / credit researcher

1. [`riskmetrics-ewma.md`](riskmetrics-ewma)  
2. [`li-gaussian-copula.md`](li-gaussian-copula)  
3. [`../12-risk/`](12-risk/)  
4. [`merton-structural-credit.md`](merton-structural-credit)

### Infrastructure / data engineer

1. [`temporal-correctness.md`](temporal-correctness)  
2. [`data-lineage.md`](data-lineage)  
3. [`quantitative-stack.md`](quantitative-stack)  
4. [`../02-floppydisk/point-in-time-data.md`](02-floppydisk/point-in-time-data)

---

*OBSERVE. LEARN. SIMULATE. EVALUATE.*
