# Rebalancing

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Rebalancing** restores target weights or hedge ratios as markets move and time passes. It realizes costs and taxes (where relevant) and can dominate paper performance. Every Robber Baron multi-period evaluation must state a rebalance policy.

---

## Practical View

| Policy | Idea |
|--------|------|
| Calendar | Rebalance every \(n\) days |
| Threshold | When drift exceeds band |
| Greek target | Restore delta/vega caps |
| Volatility targeting | Scale exposure to target vol |

```mermaid
flowchart LR
  Drift[Weights drift] --> Trigger[Policy trigger]
  Trigger --> Trade[Trades + costs]
  Trade --> Target[Back toward target]
```

> **IMPORTANT**
> Backtests that rebalance without costs invent alpha. Include spreads, fees, and market impact proxies.

### Robber Baron (PLANNED)

Rebalance rules are part of strategy/portfolio \(\pi\); MC applies them pathwise; report turnover distributions.

---

## Mathematical View

Discrete times \(t_j\); after marks, project \(w_{t_j}\) onto target set \(\mathcal{T}\) with cost \(c(\Delta w)\). Optimal rebalancing under costs is its own control problem—heuristics must be labeled.

---

## Related

- [hedging.md](13-portfolio/hedging)  
- [portfolio-construction.md](13-portfolio/portfolio-construction)  
- [../12-risk/liquidity-risk.md](../12-risk/liquidity-risk.md)  
