# Institutional Model Map

> **Attribution:** Robber Baron research implementations  
> **Status:** IMPLEMENTED (documentation taxonomy)  
> **Brand:** Robber Baron  
> **Cross-links:** [`README.md`](README), [`formula-index.md`](formula-index), [`attribution-policy.md`](attribution-policy)

---

## Executive Summary

Visual and tabular **taxonomy** of institutional quantitative models documented in Section 27, organized by **domain**, **attribution class**, and **Robber Baron integration status**. Use this map to navigate from research question to model page without assuming implementation.

---

## Why It Matters

Institutional quant spans hundreds of models. A **single map** prevents:

- Duplicate documentation under conflicting names.
- Confusion between **academic**, **vendor**, and **PLANNED Robber Baron** status.
- Missing cross-links to [`../09-options/`](09-options/), [`../12-risk/`](12-risk/), etc.

---

## Domain Taxonomy (Mermaid)

```mermaid
mindmap
  root((Institutional Quant))
    Portfolio
      Black-Litterman
      Optimization
      Stat Arb
    Volatility
      Heston
      SABR
      SVI
      Dupire
      Merton JD
    Risk
      RiskMetrics EWMA
      Li Copula
      Merton Credit
    Rates
      Fixed Income Models
    Microstructure
      Kyle Lambda
      Glosten-Milgrom
      Almgren-Chriss
    Time Series
      Ornstein-Uhlenbeck
    ML RL
      Gordon Ritter Survey
      Causal Inference
    Infrastructure
      Numerical Methods
      Temporal Correctness
      Data Lineage
      Quant Stack
    Research
      Memecoin Case Study
```

---

## Model Registry Table

| Model | Page | Primary attribution | RB status |
|-------|------|---------------------|-----------|
| Black-Litterman | [`black-litterman.md`](black-litterman) | Academic | PLANNED |
| RiskMetrics EWMA | [`riskmetrics-ewma.md`](riskmetrics-ewma) | Used by institutions | PLANNED |
| Heston SV | [`heston-model.md`](heston-model) | Academic | PLANNED |
| Almgren–Chriss | [`almgren-chriss.md`](almgren-chriss) | Academic | PLANNED |
| Gordon Ritter ML/RL | [`gordon-ritter.md`](gordon-ritter) | GS-affiliated / Academic | RESEARCH |
| Fixed income suite | [`fixed-income-models.md`](fixed-income-models) | Academic / Institutional | PLANNED |
| Li Gaussian copula | [`li-gaussian-copula.md`](li-gaussian-copula) | Academic | NOT PLANNED (literacy) |
| Ornstein–Uhlenbeck | [`ornstein-uhlenbeck.md`](ornstein-uhlenbeck) | Academic | PLANNED |
| Kyle lambda | [`kyle-lambda.md`](kyle-lambda) | Academic | PLANNED |
| Merton jump-diffusion | [`merton-jump-diffusion.md`](merton-jump-diffusion) | Academic | PLANNED |
| Statistical arbitrage | [`statistical-arbitrage.md`](statistical-arbitrage) | Academic / Used by institutions | PLANNED |
| SABR | [`sabr-model.md`](sabr-model) | Academic | PLANNED |
| Dupire local vol | [`dupire-local-volatility.md`](dupire-local-volatility) | Academic | PLANNED |
| SVI surface | [`svi-volatility-surface.md`](svi-volatility-surface) | Academic | PLANNED |
| Merton structural credit | [`merton-structural-credit.md`](merton-structural-credit) | Academic | PLANNED (low) |
| Glosten–Milgrom | [`glosten-milgrom.md`](glosten-milgrom) | Academic | PLANNED (research) |
| Optimization | [`optimization-quant-finance.md`](optimization-quant-finance) | Academic / Institutional | PLANNED |
| Numerical methods | [`numerical-methods.md`](numerical-methods) | Academic / Used by institutions | PLANNED |
| Causal inference | [`causal-inference.md`](causal-inference) | Academic | RESEARCH |

---

## Integration Pipeline Map

```mermaid
flowchart TB
  subgraph L12 [L1-L2 Data]
    FD[Floppydisk EXTERNAL]
    TC[temporal-correctness]
    DL[data-lineage]
  end

  subgraph Models [L4 Models Section 27]
    P[Portfolio BL Opt StatArb]
    V[Vol Heston SABR SVI Dupire JD]
    R[Risk EWMA Credit Copula]
    M[Micro Kyle GM AC]
    FI[Fixed Income]
  end

  subgraph Outputs [L5-L9]
    FC[Forecasts]
    MC[Monte Carlo]
    ST[Strategies]
    RK[Risk]
    VAL[Validation]
  end

  FD --> TC --> DL
  DL --> Models
  Models --> FC --> ST
  FC --> MC --> RK --> VAL
  ST --> RK
```

See [`quantitative-stack.md`](quantitative-stack).

---

## Cross-Section Links

| Section 27 domain | Primary Robber Baron section |
|-------------------|----------------------------|
| Volatility models | [`../09-options/`](09-options/) |
| Risk / EWMA | [`../12-risk/`](12-risk/) |
| Portfolio / BL | [`../13-portfolio/`](13-portfolio/) |
| Stat arb / backtest | [`../14-backtesting/`](14-backtesting/) |
| MC / numerics | [`../11-monte-carlo/`](11-monte-carlo/) |
| ML / causality | [`../07-financial-machine-learning/`](07-financial-machine-learning/) |
| Floppydisk contracts | [`../02-floppydisk/`](02-floppydisk/) |
| GS Quant reference | [`../22-open-source/gs-quant.md`](22-open-source/gs-quant) |

---

## Attribution Legend

| Tag | Meaning |
|-----|---------|
| Academic models | Published peer-reviewed / textbook canon |
| Developed at GS | Public GS OSS only (GS Quant) |
| GS-affiliated researchers | Verify per paper date |
| Used by institutions | Industry practice, not Robber Baron verified |
| Robber Baron research implementations | PLANNED designs in this repo |

Full rules: [`attribution-policy.md`](attribution-policy).

---

## Priority Tiers (PLANNED Roadmap — Not Commitments)

| Tier | Models | Rationale |
|------|--------|-----------|
| P0 | EWMA, SVI, BL, Optimization, Temporal/Lineage | Core research loop |
| P1 | Heston, AC, OU/Stat arb, Numerics | Options + execution + pairs |
| P2 | SABR, Dupire, Kyle, Merton JD | Desk parity studies |
| P3 | Fixed income LMM, Structural credit, Li copula | Specialized / literacy |

Align with [`../25-roadmap/`](25-roadmap/) when sequencing builds.

---

## Implementation Status

| Artifact | Status |
|----------|--------|
| This map | **IMPLEMENTED** (docs) |
| All listed engines | **PLANNED** or **RESEARCH** |

---

## Related Documents

- [`README.md`](README) — section index
- [`formula-index.md`](formula-index) — equation lookup
- [`quantitative-stack.md`](quantitative-stack) — nine levels
