# Hedging

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Hedge templates for evaluation—not recommendations. Verification ≠ profitability.

---

## Simple View

A **hedge** reduces unwanted exposures—delta hedges, put protection, factor futures overlays. Hedges have costs and residual risks (basis, jump, vol). Robber Baron should evaluate **portfolio + hedge** as a combined strategy \(\pi\).

---

## Practical View

| Hedge type | Residual risks |
|------------|----------------|
| Delta hedge | Gamma, vega, jumps, costs |
| Protective put | Premium drag, strike choice |
| Index futures | Basis vs single names |
| Vol hedge | Surface dynamics |

```mermaid
flowchart LR
  Expo[Unwanted exposure] --> Hedge[Hedge instrument]
  Hedge --> Combined[Combined π]
  Combined --> MC[MC evaluation]
```

> **WARNING**
> Continuous delta-hedging folklore fails under discrete trading and gaps—simulate the actual hedge schedule.

### How Robber Baron might evaluate (PLANNED)

Compare ES/drawdown of naked vs hedged under \(\hat{F}\); include hedge rebalance costs; report basis scenarios. No claim that hedges “pay for themselves.”

---

## Mathematical View

Minimum-variance hedge ratio \(h^\star=\mathrm{Cov}(\Pi,H)/\mathrm{Var}(H)\) for linear instruments; for options, prefer full revaluation MC over static ratios alone.

---

## Related

- [../10-strategies/protective-put.md](../10-strategies/protective-put.md)  
- [../10-strategies/collars.md](../10-strategies/collars.md)  
- [rebalancing.md](13-portfolio/rebalancing)  
