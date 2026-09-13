# Portfolio Risk

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Portfolio aggregates inherit every modeling sin of their parts—plus dependence risk.

---

## Simple View

**Portfolio risk** studies the distribution of aggregated P&amp;L across positions and strategies: diversification, concentration, factor exposures, liquidity overlap, and the failure of correlations in stress.

For Robber Baron, a “portfolio” may be a research book of simultaneous strategy hypotheses evaluated under shared scenario paths—so dependence is not optional.

> **IMPORTANT**
> Summing standalone VaRs is not portfolio VaR. Joint simulation (or a coherent dependence model) is required.

---

## Practical View

### Building blocks

| Block | Role |
|-------|------|
| Positions | Weights, Greeks, notionals |
| Dependence | Correlation, copulas, factors |
| Aggregation | \(\Pi=\sum \Pi_i\) on shared paths |
| Constraints | Research caps, exposure budgets |
| Liquidity | Joint exit feasibility |

```mermaid
flowchart LR
  P1[Position 1] --> Joint[Joint scenarios]
  P2[Position 2] --> Joint
  P3[Position 3] --> Joint
  Joint --> Agg[Aggregate Π]
  Agg --> Risk[Portfolio risk metrics]
```

### Lab notes (PLANNED)

1. Drive all positions with **common** random factors when comparing diversification.  
2. Report concentration (name, factor, expiry cluster).  
3. Stress correlation → 1 for crash packs.  
4. Options: shared underlying paths critical.  
5. No fake diversification “free lunch” claims.

> **WARNING**
> Many short-premium positions on correlated underlyings look diversified in calm and synchronized in panic.

> **RESEARCH NOTE**
> Strategy marketplace visions (future) need portfolio-level verification—single-strategy badges do not compose automatically.

---

## Mathematical View

\[
\Pi = \sum_{i=1}^n \Pi_i(X),\qquad
X\sim \hat F_{\mathrm{joint}}.
\]

Risk \(\Phi(\Pi)\). Euler contributions for homogeneous \(\Phi\): \(r_i=w_i\partial_{w_i}\Phi\). Mean-variance uses \(\Sigma\); options break elliptical assumptions—prefer MC aggregation.

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Independent sims per name | Fake diversification |
| Linear corr only | Tail dependence miss |
| Ignoring overlay interactions | Double counting hedges |
| Cash ignored | Wrong net risk |
| Static weights in dynamic books | Stale picture |

---

## How Robber Baron Might Use This (PLANNED)

- Joint-path portfolio engine for multi-strategy research.  
- Link [factor-risk.md](12-risk/factor-risk) and [../13-portfolio/](../13-portfolio/).  
- Portfolio ES/drawdown as composition metrics.  
- Keep RESEARCH / PLANNED boundaries clear.

Portfolio aggregation ≠ profitability.

---

## Related

- [factor-risk.md](12-risk/factor-risk)  
- [var.md](12-risk/var)  
- [expected-shortfall.md](12-risk/expected-shortfall)  
- [../13-portfolio/portfolio-construction.md](../13-portfolio/portfolio-construction.md)  
- [risk-overview.md](12-risk/risk-overview)  
