# Goldman Sachs / GS Quant — Architectural Benchmark Section

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / EXTERNAL REFERENCE  
> **License (upstream):** Apache-2.0 — [github.com/goldmansachs/gs-quant](https://github.com/goldmansachs/gs-quant)  
> **Affiliation:** Robber Baron is **not** affiliated with or endorsed by Goldman Sachs.

---

## Simple View

This section is a **structured study** of Goldman Sachs's public open-source quantitative toolkit, **GS Quant**, as an **architectural benchmark** for Robber Baron. GS Quant is real, permissively licensed software that anyone can read and install. Robber Baron is a separate, documentation-first research engine with different product goals.

We study GS Quant to learn **how a large institution packages quantitative finance in Python**—not to claim partnership, not to copy proprietary materials, and not to pretend Robber Baron already integrates it. Every Robber Baron integration idea in this section is **PLANNED** or **CONCEPTUAL** unless explicitly marked otherwise (nothing is implemented in this repository as of 2026-09).

> **IMPORTANT**  
> Never say "Goldman Sachs-grade." Never imply endorsement. Never paste proprietary GS documents into this repo.

---

## Relationship to `docs/22-open-source/`

| Location | Role |
|----------|------|
| [`../22-open-source/gs-quant.md`](22-open-source/gs-quant) | Short dependency card: license, strengths, limits |
| [`../22-open-source/gs-quant-case-study.md`](22-open-source/gs-quant-case-study) | What RB can learn: objects, platform firewall, packaging |
| [`../22-open-source/gs-quant-installation-study.md`](22-open-source/gs-quant-installation-study) | Study install without Marquee credentials |
| [`../22-open-source/gs-quant-and-open-source-tradition.md`](22-open-source/gs-quant-and-open-source-tradition) | OSS tradition context |
| **This section (`28-goldman-sachs/`)** | Deep domain-by-domain architectural survey + RB integration strategy |

Read the open-source cards first for policy and firewall rules; use this section for **domain depth** and **comparative planning**.

---

## Section index

| # | Document | Focus |
|---|----------|-------|
| 1 | [gs-quant-overview.md](gs-quant-overview) | What GS Quant is; OSS vs Marquee; study boundaries |
| 2 | [gs-quant-architecture.md](gs-quant-architecture) | Object model, layers, composability patterns |
| 3 | [gs-quant-derivatives.md](gs-quant-derivatives) | Instruments, pricing, greeks, vol surfaces |
| 4 | [gs-quant-risk.md](gs-quant-risk) | Measures, sensitivities, aggregation |
| 5 | [gs-quant-statistics.md](gs-quant-statistics) | Distributions, econometrics, time-series helpers |
| 6 | [gs-quant-scenarios.md](gs-quant-scenarios) | Historical, hypothetical, and risk-factor shocks |
| 7 | [gs-quant-backtesting.md](gs-quant-backtesting) | Strategy simulation patterns (conceptual) |
| 8 | [gs-quant-portfolio-analytics.md](gs-quant-portfolio-analytics) | Optimization, attribution, construction |
| 9 | [gs-quant-cross-asset.md](gs-quant-cross-asset) | Equities, rates, FX, credit, commodities |
| 10 | [gs-quant-integration-strategy.md](gs-quant-integration-strategy) | Integrate vs build; licensing; data deps |
| 11 | [gs-quant-vs-robber-baron.md](gs-quant-vs-robber-baron) | Side-by-side comparison table |
| 12 | [gs-quant-research-references.md](gs-quant-research-references) | Papers, public docs, citation hygiene |
| 13 | [goldman-sachs-quantitative-research-case-study.md](goldman-sachs-quantitative-research-case-study) | Black-Litterman history vs OSS vs RB |
| 14 | [gs-quant-attribution-and-licensing.md](gs-quant-attribution-and-licensing) | Apache-2.0 obligations; trademark firewall |

---

## Reading paths

### Architects / systems engineers

1. [gs-quant-overview.md](gs-quant-overview)  
2. [gs-quant-architecture.md](gs-quant-architecture)  
3. [gs-quant-integration-strategy.md](gs-quant-integration-strategy)  
4. [gs-quant-attribution-and-licensing.md](gs-quant-attribution-and-licensing)  
5. [`../01-architecture/adr/ADR-002-robber-baron-owns-quant-computation.md`](01-architecture/adr/ADR-002-robber-baron-owns-quant-computation)

### Quant researchers

1. [gs-quant-overview.md](gs-quant-overview)  
2. Domain pages matching your asset class (derivatives, risk, portfolio)  
3. [gs-quant-vs-robber-baron.md](gs-quant-vs-robber-baron)  
4. [goldman-sachs-quantitative-research-case-study.md](goldman-sachs-quantitative-research-case-study)  
5. Robber Baron validation: [`../14-backtesting/`](14-backtesting/), [`../15-model-validation/`](15-model-validation/)

### Compliance / legal reviewers

1. [gs-quant-attribution-and-licensing.md](gs-quant-attribution-and-licensing)  
2. [`../22-open-source/license-analysis.md`](22-open-source/license-analysis)  
3. [`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer)

---

## Status legend (used throughout this section)

| Label | Meaning in this section |
|-------|-------------------------|
| **EXTERNAL** | GS Quant upstream; verify on pin |
| **RESEARCH** | Robber Baron study notes; not runtime claims |
| **PLANNED** | Intended RB direction; no code yet |
| **CONCEPTUAL** | Design sketch; may never ship |
| **HISTORICAL** | GS research attribution; not OSS feature claim |
| **IMPLEMENTED** | In Robber Baron repo — **essentially none for quant engine** |

---

## Ecosystem placement

```mermaid
flowchart TB
  subgraph ext [EXTERNAL]
    FD[Floppydisk data plane]
    GQ[GS Quant Apache-2.0 study reference]
    QL[QuantLib selective]
    GE[General.exchange execution]
  end
  subgraph rb [Robber Baron PLANNED]
    FC[Forecast distributions]
    MC[Monte Carlo engine]
    ST[Strategy selection]
    RK[Risk lenses]
    VAL[Validation integrity]
    FC --> MC --> RK
    FC --> ST --> MC
    RK --> VAL
  end
  FD --> FC
  GQ -. study only .-> rb
  QL -. selective .-> rb
  VAL --> GE
```

GS Quant sits **outside** the Robber Baron kernel as a **benchmark and optional future adapter target**, never as an affiliation badge.

---

## What this section deliberately excludes

| Excluded | Reason |
|----------|--------|
| Proprietary GS internal docs | Legal / ethical hard stop |
| Marquee credential workflows | Platform ops; see installation firewall |
| Fake API parity tables with invented coverage % | Documentation honesty |
| Claims that RB "uses" GS Quant today | Nothing integrated in repo |
| "Goldman Sachs-grade" marketing language | Explicitly banned |

---

## Cross-links to Robber Baron domains

| GS Quant theme (conceptual) | Robber Baron planned locus |
|-----------------------------|----------------------------|
| Measures / risk requests | [`../12-risk/`](12-risk/) |
| Monte Carlo paths | [`../11-monte-carlo/`](11-monte-carlo/) |
| Portfolio construction | [`../13-portfolio/`](13-portfolio/) |
| Backtesting honesty | [`../14-backtesting/`](14-backtesting/) |
| ML forecast validation | [`../07-financial-machine-learning/`](07-financial-machine-learning/) |
| Options / greeks | [`../09-options/`](09-options/) |

---

## Maintainer notes

- Re-verify upstream **LICENSE** on every GS Quant version pin referenced in ADRs.  
- When upstream public docs change, update **EXTERNAL** labels—not RB capability claims.  
- Negative study results (modules rejected for RB) belong in ADRs under [`../01-architecture/adr/`](01-architecture/adr/).  
- All pages repeat non-affiliation; do not remove for brevity.

---

## See also

- [`../22-open-source/gs-quant.md`](22-open-source/gs-quant)  
- [`../22-open-source/gs-quant-case-study.md`](22-open-source/gs-quant-case-study)  
- [`../19-developer/implementation-map.md`](19-developer/implementation-map)  
- [`../25-roadmap/current-state.md`](25-roadmap/current-state)

# OBSERVE. LEARN. SIMULATE. EVALUATE.
