# Inflation, Funding, and Cross-Currency Mechanics

> **Attribution:** Academic and institutional conventions; **EXTERNAL REFERENCE** (ISDA, BIS)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`interest-rate-derivatives.md`](interest-rate-derivatives), [`fixed-income-building-blocks.md`](fixed-income-building-blocks), [`xva-decomposition.md`](xva-decomposition), [`repo-securities-lending.md`](repo-securities-lending)

---

## Executive Summary

**Inflation-linked** analytics connect nominal and real yields through **breakeven inflation**. **Inflation swaps** transfer inflation exposure. **Cross-currency** pricing relies on **covered interest parity (CIP)** in frictionless theory; **cross-currency basis** reflects funding frictions, balance sheet costs, and market segmentation. These topics bridge rates, funding, and global fixed income.

> **CONCEPTUAL**  
> Not investment advice. Basis and breakevens embed liquidity and policy risk.

---

## Why It Matters

1. **Real rates** matter for long-horizon discounting and macro research.
2. **Inflation hedging** is distinct from nominal rate hedging.
3. **FX forwards** and cross-currency swaps require consistent discounting across currencies.
4. **Funding** links to FVA ([`xva-decomposition.md`](xva-decomposition)) and repo markets ([`repo-securities-lending.md`](repo-securities-lending)).

---

## Historical Context

| Era | Development |
|-----|-------------|
| 1980s+ | TIPS / linkers in sovereign markets |
| 1990s+ | Zero-coupon inflation swaps (ZCIIS) |
| Pre-2008 | CIP approximately held for major pairs |
| 2008+ | Persistent **cross-currency basis** (USD funding premium) |
| 2020s | Inflation volatility post-pandemic; RFR multi-curve world |

---

## Mathematical Foundation

### Fisher equation and breakeven inflation

Approximate link between **nominal yield** \(y_n\), **real yield** \(y_r\), and **expected inflation** \(\pi^e\):

$$
y_n \approx y_r + \pi^e
$$

**Breakeven inflation (BEI)** at maturity \(T\) from linkers vs nominals:

$$
\mathrm{BEI}(T) = y_n(T) - y_r(T)
$$

BEI embeds **inflation risk premium**, **liquidity differences**, and **convexity** — not pure expectations.

### Real yield from index-linked bond (sketch)

Real coupon bond priced off **real discount curve** \(P_{\mathrm{real}}(t,T)\):

$$
B_{\mathrm{real}}(t) = \sum_i C_i^{\mathrm{real}} \, P_{\mathrm{real}}(t,T_i)
$$

Index ratio \(I(T)/I(t)\) scales cash flows per index definition (CPI, HICP, RPI — **jurisdiction-specific**).

### Zero-coupon inflation swap (ZCIIS)

At maturity \(T\), payoff on unit notional:

$$
\Pi_T = I(T)/I(t_0) - (1 + K)^\tau
$$

where \(K\) is **fixed real rate** (breakeven quote), \(\tau\) is year fraction, \(I\) is inflation index.

Par \(K\) sets \(PV = 0\) at inception using nominal discount curve for PV of fixed leg and **seasonality-adjusted** forward inflation for float leg.

### YoY inflation swap

Payoff on annualized inflation rate vs fixed strike — conventions for lag, interpolation, and seasonality (**ISDA — EXTERNAL REFERENCE**).

### Covered interest parity (CIP)

No-arbitrage FX forward \(F_t\) for spot \(S_t\), domestic/foreign rates \(r_d, r_f\):

$$
F_t = S_t \,\frac{P_f(t,T)}{P_d(t,T)} = S_t \exp\left((r_d - r_f)(T-t)\right)
$$

(under continuous compounding sketch).

### Cross-currency basis swap

Exchange **USD floating (OIS)** vs **EUR floating (OIS)** plus **basis spread** \(b\):

$$
PV = \sum_i \Delta_i \left( F_{\mathrm{USD},i} - F_{\mathrm{EUR},i} \cdot \frac{S_i}{S_0} - b \right) P_{\mathrm{USD}}(t,T_i)
$$

(sketch; quanto and collateral currency matter).

**Basis** \(b \neq 0\) violates naive CIP — **funding and balance sheet** explanation (BIS working papers — **EXTERNAL REFERENCE**).

```mermaid
flowchart TB
  subgraph Nominal["Nominal rates"]
    YN[y_n curve]
  end
  subgraph Real["Real rates"]
    YR[y_r curve]
  end
  subgraph Inflation["Inflation"]
    BEI[Breakeven BEI]
    INF[Inflation swap K]
  end
  subgraph FX["Cross-currency"]
    CIP[CIP theory]
    BASIS[Basis spread b]
  end
  YN --> BEI
  YR --> BEI
  BEI --> INF
  CIP --> BASIS
  YN --> CIP
```

### Multi-currency discounting

Each currency has **OIS discount curve** \(P_d, P_f\). Collateral in currency \(c\) → discount on \(P_c\). **FX forward** derived from curve ratio plus **basis adjustment** when not collateralized in foreign currency.

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(y_n, y_r\) | Nominal, real yield |
| \(\mathrm{BEI}\) | Breakeven inflation |
| \(I(t)\) | Inflation index level |
| \(K\) | Inflation swap fixed rate |
| \(S_t, F_t\) | Spot, forward FX |
| \(b\) | Cross-currency basis spread |
| \(P_d, P_f\) | Domestic, foreign discount factors |

---

## Assumptions

1. **Index definitions** fixed per contract (lag, seasonality).
2. **No arbitrage** within each currency curve set.
3. **CIP** as benchmark; basis captures deviations.
4. **Credit and funding** often omitted in introductory BEI — add overlays for institutional use.

---

## Intuition

- **Breakeven:** market-implied inflation compensation; moves with policy and growth shocks.
- **Linker convexity:** inflation gamma in long linkers — separate from nominal DV01.
- **Basis:** borrowing USD via FX swap vs direct USD funding price difference.
- **Funding currency:** collateral currency drives discount curve choice.

---

## Instrument Summary

| Instrument | Primary use |
|------------|-------------|
| TIPS / linkers | Real yield exposure |
| ZCIIS / YoY inflation swap | Pure inflation transfer |
| FX forward | Hedge FX from curve parity + basis |
| XCCY basis swap | Fund in foreign currency; basis trading |
| Mark-to-market cross-currency swap | Long-dated FX + rate exposure |

---

## Numerical Implementation

> **PLANNED**

| Task | Method |
|------|--------|
| BEI curve | Nominal minus real pillar-by-pillar |
| Inflation swap PV | Seasonality-adjusted forward CPI |
| XCCY | Dual-curve bootstrap with basis quotes |
| Seasonality | Monthly historical regression on CPI |

---

## Data Requirements

- Nominal OIS/swap curves per currency
- Real yield curves / linker prices
- Inflation fixings (CPI, HICP, etc.)
- FX forwards, XCCY basis quotes
- Index seasonality factors

---

## Example (ILLUSTRATIVE / SYNTHETIC)

| Maturity | Nominal (%) | Real (%) | BEI (%) |
|----------|-------------|----------|---------|
| 5y | 4.0 | 1.5 | 2.5 |
| 10y | 4.2 | 1.8 | 2.4 |

5y BEI 2.5% = nominal-real spread; **not** a forecast guarantee.

USD/EUR basis +25bp on 5y XCCY: USD lenders receive premium vs CIP-implied fair value (illustrative sign — **verify convention**).

---

## Applications

- Macro scenario design ([`../12-risk/scenario-analysis.md`](12-risk/scenario-analysis))
- Real rate research for long-horizon equity discount rates
- Funding cost attribution to FVA
- Global bond portfolio hedging

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Inflation curve | BEI, seasonality |
| Multi-ccy | FX forward from curves + basis |
| Scenario | Inflation + basis joint shocks |

---

## Floppydisk Inputs

- CPI/index fixings
- Linker and nominal bond prices
- FX and XCCY quotes (licensed)

---

## Validation

- BEI vs inflation swap par rate consistency
- FX forward vs curve-implied forward (with basis)
- Seasonality model vs realized index

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| BEI as forecast | Ignores premium and liquidity |
| Wrong index lag | Contract vs analytics mismatch |
| Sign on basis | Market quoting convention |
| Single curve FX | Ignores collateral currency |
| Deflation floor | Linker embedded options unmodeled |

---

## Model Risk

- **Regime shifts** in inflation (central bank reaction functions).
- **Basis persistence** — CIP "violation" may be structural.
- **Jurisdiction:** RPI vs CPI, EU HICP exclusions.

Link: [`../12-risk/model-risk.md`](12-risk/model-risk).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Inflation pricer | **PLANNED** |
| XCCY bootstrap | **PLANNED** |

---

## Related Models

| Model | Link |
|-------|------|
| Interest rate derivatives | [`interest-rate-derivatives.md`](interest-rate-derivatives) |
| XVA / funding | [`xva-decomposition.md`](xva-decomposition) |
| Repo / funding | [`repo-securities-lending.md`](repo-securities-lending) |
| Fixed income models | [`../27-institutional-quant/fixed-income-models.md`](27-institutional-quant/fixed-income-models) |

---

## References

- Fleckenstein, Longstaff, & Lustig (2014). The TIPS-Treasury bond puzzle.
- BIS working papers on cross-currency basis (**EXTERNAL REFERENCE**).
- ISDA inflation derivatives definitions (**EXTERNAL REFERENCE**).
- Buraschi & Menini. *Inflation Risk and Products* (handbook chapters).
