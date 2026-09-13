# Value-at-Risk (VaR)

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** VaR is a model-dependent quantile. It is not a promise about live losses, capital, or regulatory compliance.

---

## Simple View

**Value-at-Risk** asks: under this loss distribution, what loss threshold is breached only with small probability \(\alpha\)? It is a single number summarizing a tail—useful as a headline, dangerous as a sole guardian.

Two strategies can share the same VaR and differ violently beyond it. Robber Baron therefore treats VaR as a **companion** to expected shortfall and pathwise drawdown—not as a complete risk story.

> **IMPORTANT**
> Always state: loss definition, \(\alpha\), horizon, measure (\(\hat{\mathbb{P}}\) vs \(\mathbb{Q}\)), and estimation method.

---

## Practical View

### Estimation families

| Method | Idea | Watch-outs |
|--------|------|------------|
| Historical | Empirical quantile of past P&amp;L | Regime nonstationarity |
| Parametric | Normal/t closed-form quantile | Thin or wrong tails |
| Monte Carlo | Quantile of simulated \(\Pi\) | Needs large \(K\) in tails |
| Filtered HS | Vol-scaled residuals | Still model structure |

```mermaid
flowchart LR
  Loss[Loss distribution L] --> Q[Quantile]
  Q --> VaR[VaR_alpha]
  Loss --> Beyond[Mass beyond VaR]
  Beyond --> ES[Needs ES / tail tools]
```

### Lab reporting (PLANNED)

1. Sign convention: positive loss vs negative P&amp;L—pick one and stick.  
2. Report VaR **with** ES at the same \(\alpha\).  
3. Bootstrap or MC SE for the quantile when feasible.  
4. Stress the generator; don’t only stress \(\alpha\).  
5. No fabricated “regulatory VaR” claims in research docs.

> **WARNING**
> VaR can fail subadditivity: diversified portfolios may show higher VaR than sums of parts under some laws—messy for allocation narratives.

> **RESEARCH NOTE**
> For options books, P&amp;L VaR from full revaluation beats delta-normal approximations when gamma/vega matter.

---

## Mathematical View

One common convention for loss \(L\):

\[
\mathrm{VaR}_{\alpha}(L)=\inf\{x\in\mathbb{R}:\mathbb{P}(L\le x)\ge 1-\alpha\}.
\]

Equivalently, a high quantile of \(L\). Alternative conventions use left-tail P&amp;L—**state yours**.

For continuous \(L\) with density, \(\mathbb{P}(L>\mathrm{VaR}_\alpha)=\alpha\).

Coherent risk-measure axioms (translation invariance, subadditivity, positive homogeneity, monotonicity): VaR can violate subadditivity. ES is coherent under standard conditions.

---

## Failure Modes

| Failure | Consequence |
|---------|-------------|
| VaR-only dashboards | Hidden crash severity |
| Tiny historical windows | False calm |
| Delta-normal options | Missed convexity |
| Peeking \(\alpha\) | Multiple-testing theater |
| Ignoring costs in \(\Pi\) | Optimistic loss law |

---

## How Robber Baron Might Use This (PLANNED)

- Report strategy VaR from Monte Carlo under \(\hat{F}\) beside ES and drawdown.  
- Prefer full revaluation ensembles for multi-leg options.  
- Treat VaR breaches in backtests as diagnostic events, not scoreboard glory.  
- Never equate low research VaR with safety.

Verification of VaR pipelines ≠ profitability.

---

## Related

- [cvar.md](12-risk/cvar)  
- [expected-shortfall.md](12-risk/expected-shortfall)  
- [tail-risk.md](12-risk/tail-risk)  
- [../11-monte-carlo/confidence-intervals.md](../11-monte-carlo/confidence-intervals.md)  
- [risk-overview.md](12-risk/risk-overview)  
