# Dividend, Borrow, and Equity Financing

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`../09-options/black-scholes.md`](09-options/black-scholes), [`dispersion-implied-correlation.md`](dispersion-implied-correlation), [`../03-market-data/equities.md`](03-market-data/equities)

---

## Executive Summary

Equity derivatives pricing and arbitrage depend on **dividends**, **stock borrow**, and **financing rates**. Textbook forward parity with continuous dividend yield $q$ often fails for **hard-to-borrow (HTB)** names, special dividends, and corporate actions.

> **CONCEPTUAL**  
> Persistent basis between spot, forward, and options reflects **funding and borrow economics**, not necessarily free arbitrage.

---

## Forward Price with Continuous Yield

$$
F_{0,T} = S_0 \, e^{(r - q) T}
$$

where:

- $r$ — risk-free / financing rate (OIS, SOFR — convention-dependent)
- $q$ — continuous dividend yield

**Discrete dividends:** adjust spot or use dividend curve:

$$
F_{0,T} = (S_0 - PV(\text{dividends})) \, e^{rT}
$$

---

## Borrow Fee and HTB

Short stock requires **locate**; borrow fee $b$ (annualized) enters forward:

$$
F_{0,T} \approx S_0 \, e^{(r - q - b) T}
$$

**Hard-to-borrow:** $b$ spikes → put-call parity shifts → options imply **negative rebate** or elevated put prices.

```mermaid
flowchart LR
  SPOT[Spot S0] --> FWD[Forward F0T]
  R[Financing rate r] --> FWD
  Q[Dividend yield q] --> FWD
  B[Borrow fee b] --> FWD
  FWD --> PCP[Put-call parity]
  PCP --> OPT[Option implied rates]
```

---

## Equity Financing Stack

| Component | Description |
|-----------|-------------|
| **Repo / reverse repo** | Collateralized financing |
| **Securities lending** | Borrow/lend fee market |
| **Prime brokerage** | Consolidated financing |
| **Manufactured dividends** | Dividend payment on borrowed shares |

---

## Options Implications

- **American calls** on high-dividend names — early exercise boundary
- **Implied dividend** extraction from option prices
- **Skew** on HTB names — put-heavy

---

## ETF and Index Context

Index arbitrage and dispersion ([`dispersion-implied-correlation.md`](dispersion-implied-correlation)) require consistent dividend forecasts vs borrow on constituents.

---

## Failure Modes

- Using stale dividend forecasts post-announcement
- Ignoring borrow recall risk
- Tax withholding on dividends (jurisdiction-specific; not advice)
- Corporate actions (special dividends, spin-offs)

---

## Robber Baron Integration (PLANNED)

- Floppydisk: dividend schedule PIT + borrow fee time series where licensed
- Options: implied $q$ and $b$ diagnostics
- Validation: put-call parity residual monitoring

---

## References

- Hull — dividends and American options
- Reed — securities lending mechanics
- CBOE / exchange dividend adjustment policies (**EXTERNAL**)
