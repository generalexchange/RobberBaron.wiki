# Advanced Institutional Quantitative Finance

> **Section:** 29 — Advanced Institutional  
> **Status:** RESEARCH / CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron (two words)  
> **As of:** documentation pass 2026-09  
> **Scope:** Public, generalizable institutional concepts — not proprietary firm methods  
> **Implementation:** No quant engine code exists in this repository. All models below are **CONCEPTUAL**, **PLANNED**, or **EXTERNAL REFERENCE** unless explicitly labeled otherwise.

---

## Purpose

Section 29 documents **advanced institutional quantitative finance** at a level appropriate for portfolio engineers, risk managers, and microstructure researchers — while remaining an **educational wiki** with **no investment advice**.

Topics span:

- **Market microstructure** — market making, spread decomposition, order books, multi-venue routing
- **ETF mechanics** — primary/secondary markets, NAV/iNAV, fixed-income liquidity transformation
- **Index events** — reconstitution flows and inclusion effects
- **Portfolio & macro** — regime construction, factor implementation, ERC, LDI
- **Derivatives & credit** — rates, CDS, XVA, clearing, dispersion
- **Private markets** — valuation, smoothing, pacing, PME
- **Governance & production** — model validation, research lifecycle, risk controls

Every page is **CONCEPTUAL** or **PLANNED** relative to the Robber Baron engine. Formulas are pedagogical; implementation depends on data contracts, jurisdiction, and validation discipline.

> **DISCLAIMER**  
> This documentation is **educational and conceptual**. It does **not** constitute investment advice, trading recommendations, or claims about proprietary desk practices at any firm. All numerical examples are **ILLUSTRATIVE / SYNTHETIC**.

---

## Why It Matters

Robber Baron's planned engine must eventually reason about markets beyond **mid-price returns**:

1. **Liquidity provision** — reservation prices, inventory skew, adverse selection ([`avellaneda-stoikov-market-making.md`](avellaneda-stoikov-market-making)).
2. **Execution realism** — quoted/effective/realized spreads, multi-venue routing ([`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition), [`multi-venue-market-structure.md`](multi-venue-market-structure)).
3. **ETF fair value** — NAV vs iNAV, premium/discount, creation frictions ([`etf-primary-secondary-markets.md`](etf-primary-secondary-markets)).
4. **Event risk** — index reconstitution, macro surprises, credit stress.
5. **Governance** — model validation before any production narrative.

Section 27 ([`../27-institutional-quant/`](27-institutional-quant/)) covers canonical models (Kyle, Almgren–Chriss, Heston). Section 29 extends into **operational mechanics** and **institutional workflow**.

---

## Architecture Overview

```mermaid
flowchart TB
  subgraph S27["Section 27 — Institutional Quant"]
    KL[kyle-lambda.md]
    GM[glosten-milgrom.md]
    AC[almgren-chriss.md]
    HB27[hasbrouck via 03]
  end

  subgraph S03["Section 03 — Market Data"]
    MM[market-microstructure.md]
    HB[hasbrouck-microstructure.md]
    OF[order-flow.md]
    TD[tick-data.md]
    FI03[fixed-income.md]
    EQ[equities.md]
  end

  subgraph Micro["29 — Microstructure & Execution"]
    AS[avellaneda-stoikov-market-making.md]
    BAD[bid-ask-spread-decomposition.md]
    OBM[order-book-mathematics.md]
    HS[ho-stoll-dealer-model.md]
    MV[multi-venue-market-structure.md]
  end

  subgraph ETF["29 — ETF & Index Events"]
    ETF1[etf-primary-secondary-markets.md]
    ETF2[etf-nav-inav-fair-value.md]
    FIETF[fixed-income-etf-liquidity.md]
    IRA[index-reconstitution-arbitrage.md]
  end

  subgraph Port["29 — Portfolio & Macro"]
    REG[economic-regime-portfolio-construction.md]
    ERC[equal-risk-contribution-deep-dive.md]
    FACT[factor-portfolio-implementation.md]
    MACRO[macro-nowcasting-surprises.md]
    LDI[liability-driven-investment.md]
  end

  subgraph Der["29 — Derivatives & Credit"]
    IR[interest-rate-derivatives.md]
    YC[yield-curve-pca-key-rates.md]
    FIbb[fixed-income-building-blocks.md]
    CDS[cds-pricing-mechanics.md]
    RF[reduced-form-credit-models.md]
    CP[credit-portfolio-models.md]
    XVA[xva-decomposition.md]
    CCP[ccp-clearing-default-management.md]
    SIMM[isda-simm-conceptual.md]
    COL[collateral-netting-csa.md]
    CEP[counterparty-exposure-measures.md]
    INF[inflation-funding-cross-currency.md]
  end

  subgraph Vol["29 — Volatility & Exotics"]
    VS[variance-volatility-swaps.md]
    DISP[dispersion-implied-correlation.md]
    DH[dynamic-hedging-error.md]
    EXO[exotic-structured-products-overview.md]
    DIV[dividend-borrow-equity-financing.md]
  end

  subgraph PM["29 — Private Markets"]
    PMV[private-markets-valuation-performance.md]
    APPR[appraisal-smoothing-unsmoothing.md]
    PACE[commitment-pacing-j-curve.md]
    PME[kaplan-schoar-pme.md]
  end

  subgraph Gov["29 — Governance & Production"]
    MGV[model-governance-validation.md]
    IRL[institutional-research-lifecycle.md]
    PRC[production-risk-controls.md]
    RST[reverse-stress-testing.md]
    VARBT[var-backtesting-kupiec-christoffersen.md]
    FRTB[frtb-expected-shortfall.md]
    MT[measure-theory-pricing-foundations.md]
    RC[robust-covariance-shrinkage.md]
  end

  subgraph Engine["Robber Baron Engine (PLANNED)"]
    FEAT[Microstructure features]
    EXEC[Execution simulator]
    FAIR[ETF fair value]
    RISK[Liquidity & model risk]
  end

  S27 --> Micro
  S03 --> Micro
  S03 --> ETF
  S27 --> ETF
  Micro --> Engine
  ETF --> Engine
  Port --> Engine
  Der --> RISK
  Gov --> RISK
```

---

## Page Index

### Market microstructure & execution

| Document | Focus |
|----------|-------|
| [avellaneda-stoikov-market-making.md](avellaneda-stoikov-market-making) | AS reservation price, optimal quotes, inventory skew |
| [bid-ask-spread-decomposition.md](bid-ask-spread-decomposition) | Roll Cov, effective/realized spread, adverse selection |
| [order-book-mathematics.md](order-book-mathematics) | Queue position, maker–taker, latency; VPIN caveats |
| [ho-stoll-dealer-model.md](ho-stoll-dealer-model) | Dealer inventory vs adverse selection spread |
| [multi-venue-market-structure.md](multi-venue-market-structure) | Lit/dark/RFQ/auctions, fragmentation, best execution |

### ETF mechanics & index events

| Document | Focus |
|----------|-------|
| [etf-primary-secondary-markets.md](etf-primary-secondary-markets) | AP role, creation/redemption, premium — not riskless arb |
| [etf-nav-inav-fair-value.md](etf-nav-inav-fair-value) | NAV vs iNAV, stale pricing, session mismatch |
| [fixed-income-etf-liquidity.md](fixed-income-etf-liquidity) | Bond ETF liquidity transformation, RFQ, dealer inventory |
| [index-reconstitution-arbitrage.md](index-reconstitution-arbitrage) | Rebalance flows, inclusion/exclusion effects |

### Portfolio construction & macro

| Document | Focus |
|----------|-------|
| [economic-regime-portfolio-construction.md](economic-regime-portfolio-construction) | Regime-aware allocation |
| [equal-risk-contribution-deep-dive.md](equal-risk-contribution-deep-dive) | ERC optimization and constraints |
| [factor-portfolio-implementation.md](factor-portfolio-implementation) | Factor portfolios in production |
| [macro-nowcasting-surprises.md](macro-nowcasting-surprises) | Nowcasts and surprise decomposition |
| [liability-driven-investment.md](liability-driven-investment) | LDI framing |
| [robust-covariance-shrinkage.md](robust-covariance-shrinkage) | Shrinkage estimators |

### Fixed income, rates & funding

| Document | Focus |
|----------|-------|
| [fixed-income-building-blocks.md](fixed-income-building-blocks) | FI primitives and conventions |
| [yield-curve-pca-key-rates.md](yield-curve-pca-key-rates) | Curve PCA, key-rate exposures |
| [interest-rate-derivatives.md](interest-rate-derivatives) | Swaps, caps, swaptions (conceptual) |
| [inflation-funding-cross-currency.md](inflation-funding-cross-currency) | Inflation linkage, cross-currency basis |

### Credit, counterparty & clearing

| Document | Focus |
|----------|-------|
| [cds-pricing-mechanics.md](cds-pricing-mechanics) | CDS premium and recovery |
| [reduced-form-credit-models.md](reduced-form-credit-models) | Intensity-based default models |
| [credit-portfolio-models.md](credit-portfolio-models) | Portfolio credit risk |
| [xva-decomposition.md](xva-decomposition) | CVA/DVA/FVA decomposition |
| [counterparty-exposure-measures.md](counterparty-exposure-measures) | EE, PFE, EPE |
| [collateral-netting-csa.md](collateral-netting-csa) | CSA, netting sets |
| [isda-simm-conceptual.md](isda-simm-conceptual) | SIMM margin (conceptual) |
| [ccp-clearing-default-management.md](ccp-clearing-default-management) | CCP default waterfall |

### Volatility, dispersion & exotics

| Document | Focus |
|----------|-------|
| [variance-volatility-swaps.md](variance-volatility-swaps) | Variance swap replication |
| [dispersion-implied-correlation.md](dispersion-implied-correlation) | Index vs single-name vol |
| [dynamic-hedging-error.md](dynamic-hedging-error) | Discrete hedging P&amp;L |
| [exotic-structured-products-overview.md](exotic-structured-products-overview) | Exotics overview |
| [dividend-borrow-equity-financing.md](dividend-borrow-equity-financing) | Borrow, financing |

### Private markets

| Document | Focus |
|----------|-------|
| [private-markets-valuation-performance.md](private-markets-valuation-performance) | PE/VC performance measurement |
| [appraisal-smoothing-unsmoothing.md](appraisal-smoothing-unsmoothing) | Smoothing bias |
| [commitment-pacing-j-curve.md](commitment-pacing-j-curve) | Pacing and J-curve |
| [kaplan-schoar-pme.md](kaplan-schoar-pme) | Public market equivalent |

### Governance, validation & production

| Document | Focus |
|----------|-------|
| [model-governance-validation.md](model-governance-validation) | Model risk governance |
| [institutional-research-lifecycle.md](institutional-research-lifecycle) | Research workflow |
| [production-risk-controls.md](production-risk-controls) | Production controls |
| [reverse-stress-testing.md](reverse-stress-testing) | Reverse stress |
| [var-backtesting-kupiec-christoffersen.md](var-backtesting-kupiec-christoffersen) | VaR backtests |
| [frtb-expected-shortfall.md](frtb-expected-shortfall) | FRTB ES (conceptual) |
| [measure-theory-pricing-foundations.md](measure-theory-pricing-foundations) | Measure-theoretic foundations |

---

## Cross-Cutting Themes

### Adverse selection vs inventory

| Component | Theory | Section 29 page |
|-----------|--------|-----------------|
| Adverse selection | Kyle, Glosten–Milgrom | [`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition) |
| Inventory risk | Ho–Stoll, Avellaneda–Stoikov | [`ho-stoll-dealer-model.md`](ho-stoll-dealer-model), [`avellaneda-stoikov-market-making.md`](avellaneda-stoikov-market-making) |
| Empirical measurement | Hasbrouck, Glosten–Harris | [`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure) |

### Temporary vs permanent impact

[`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss) (temporary + permanent) connects to **realized spread** and **price impact** in [`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition).

### Primary vs secondary market linkage

ETF pages formalize how creation/redemption anchors \(P_t\) to NAV — with frictions that prevent textbook arbitrage.

---

## Relationship to Adjacent Sections

| Section | Role | Link |
|---------|------|------|
| 03 — Market Data | Asset-class grammar, tick/quote ingestion | [`../03-market-data/README.md`](03-market-data/README) |
| 27 — Institutional Quant | Kyle, Almgren–Chriss, Heston, BL | [`../27-institutional-quant/README.md`](27-institutional-quant/README) |
| 12 — Risk | VaR, ES, stress | [`../12-risk/`](12-risk/) |
| 13 — Portfolio | Mean-variance, factors | [`../13-portfolio/`](13-portfolio/) |
| 14 — Backtesting | Liquidity realism | [`../14-backtesting/`](14-backtesting/) |
| 15 — Model Validation | Validation tiers | [`../15-model-validation/`](15-model-validation/) |
| 26 — Policies | Research disclaimer | [`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer) |

### Key cross-links (required)

- [`../03-market-data/market-microstructure.md`](03-market-data/market-microstructure)
- [`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure)
- [`../03-market-data/order-flow.md`](03-market-data/order-flow)
- [`../03-market-data/tick-data.md`](03-market-data/tick-data)
- [`../03-market-data/equities.md`](03-market-data/equities)
- [`../03-market-data/fixed-income.md`](03-market-data/fixed-income)
- [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda)
- [`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss)
- [`../27-institutional-quant/glosten-milgrom.md`](27-institutional-quant/glosten-milgrom)

---

## Reading Order

**Microstructure track (recommended entry):**

1. [`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition)
2. [`ho-stoll-dealer-model.md`](ho-stoll-dealer-model)
3. [`avellaneda-stoikov-market-making.md`](avellaneda-stoikov-market-making)
4. [`order-book-mathematics.md`](order-book-mathematics)
5. [`multi-venue-market-structure.md`](multi-venue-market-structure)

**ETF track:**

1. [`etf-nav-inav-fair-value.md`](etf-nav-inav-fair-value)
2. [`etf-primary-secondary-markets.md`](etf-primary-secondary-markets)
3. [`fixed-income-etf-liquidity.md`](fixed-income-etf-liquidity)
4. [`index-reconstitution-arbitrage.md`](index-reconstitution-arbitrage)

**Prerequisites:** [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda), [`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure), [`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss).

---

## Notation Conventions (Section-Wide)

| Symbol | Typical Meaning |
|--------|-----------------|
| \(S_t, M_t\) | Mid-price |
| \(q_t\) | Inventory |
| \(\sigma, \gamma\) | Volatility, risk aversion |
| \(\lambda, \pi\) | Kyle lambda, adverse selection component |
| \(\text{NAV}_t, \text{iNAV}_t\) | Official and intraday ETF fair value |
| \(\Delta_t\) | ETF premium \((P - \text{NAV})/\text{NAV}\) |

Per-page notation tables appear in each document.

---

## Failure Modes (Section-Wide)

| Failure | Symptom | Mitigation |
|---------|---------|------------|
| Mid-only backtest | Unrealistic fills | Effective spread + impact |
| Stale NAV | False ETF arb | iNAV freshness ([`etf-nav-inav-fair-value.md`](etf-nav-inav-fair-value)) |
| Single-venue data | Miss discovery | Multi-venue Hasbrouck |
| Over-trusted VPIN | Spurious toxicity | See [`order-book-mathematics.md`](order-book-mathematics) |
| Index front-run fantasy | Overstated rebalance alpha | Capacity + anticipation ([`index-reconstitution-arbitrage.md`](index-reconstitution-arbitrage)) |
| Model without governance | Unvalidated production | [`model-governance-validation.md`](model-governance-validation) |

---

## Robber Baron Integration (PLANNED)

| Module | Section 29 inputs | Status |
|--------|-------------------|--------|
| Microstructure features | Spread decomposition, queue proxies | **PLANNED** |
| Execution simulator | AS quotes, multi-venue SOR | **PLANNED** |
| ETF fair-value layer | NAV/iNAV reconciliation | **PLANNED** |
| Event calendar | Index reconstitution, macro | **PLANNED** |
| Credit/XVA stack | Counterparty, collateral | **PLANNED** |
| Model governance | Validation gates | **PLANNED** |

Data flows from **Floppydisk** (**EXTERNAL**).

---

## Editorial Boundary

- **Neutral titles** — no firm-specific strategy pages.
- **Public institutional context** may cite **EXTERNAL** sources (regulators, ISDA, BIS, academic literature).
- **No** claims of proprietary knowledge, guaranteed returns, or trade recommendations.
- **Status honesty** — IMPLEMENTED / PARTIAL / PLANNED / RESEARCH labels apply per module.

---

## Implementation Status

| Item | Status |
|------|--------|
| Section 29 documentation | **IMPLEMENTED** (wiki pass) |
| Microstructure engine | **PLANNED** |
| ETF fair-value engine | **PLANNED** |
| Multi-venue router | **PLANNED** |
| Live trading | **NOT IN SCOPE** |

---

## References

- Avellaneda & Stoikov (2008); Ho & Stoll (1981); Roll (1984); Hasbrouck (1993, 1995)
- Kyle (1985); Almgren & Chriss (2001); Glosten & Milgrom (1985)
- Harris, L. (2003). *Trading and Exchanges*. Oxford University Press.
- Robber Baron: [`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer), [`../27-institutional-quant/attribution-policy.md`](27-institutional-quant/attribution-policy)

---

*Structure before speed. Know the book before you quote it.*
