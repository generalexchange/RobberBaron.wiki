# Expected Shortfall

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Expected shortfall is an average of model tail losses—not an insurance policy.

---

## Simple View

**Expected shortfall (ES)** answers: in the worst \(\alpha\) fraction of outcomes under this law, what is the average loss? It is the headline tail metric Robber Baron prefers alongside drawdown when comparing option strategies.

ES cares about severity past VaR. That makes it harsher—and more honest—for short-convexity structures.

> **IMPORTANT**
> ES inherits every flaw of the loss model. Fat-tail generators raise ES; GBM calm lowers it. Report the generator.

---

## Practical View

### Estimation

| Approach | Notes |
|----------|-------|
| Historical average beyond VaR | Simple; regime-sensitive |
| Monte Carlo empirical ES | Natural with strategy sims |
| Parametric | Sensitive to distribution family |
| Importance sampling | Helps rare tails |

```mermaid
flowchart TB
  Paths[Simulated Π] --> Loss[Loss L=-Π or defined]
  Loss --> VaR[VaR_alpha]
  Loss --> ES[Average beyond VaR]
```

### Lab checklist (PLANNED)

1. Define loss vs P&amp;L sign once in the risk engine.  
2. Require minimum expected tail count (e.g. \(\alpha K\) not tiny).  
3. Publish ES with VaR, \(K\), \(\alpha\), seed.  
4. Compare strategies under identical path clouds.  
5. Add jump/vol stress ES as separate columns—not blended silently.

> **RESEARCH NOTE**
> Regulatory ES discussions are **out of scope** as compliance claims. Research ES is an internal evaluation tool.

> **WARNING**
> Ranking by mean P&amp;L while hiding ES invites short-premium illusions.

---

## Mathematical View

A standard integral representation:

\[
\mathrm{ES}_{\alpha}(L)=\frac{1}{\alpha}\int_{1-\alpha}^{1}q_u(L)\,du
\]

where \(q_u\) is the \(u\)-quantile (conventions vary on \(\alpha\) vs \(1-\alpha\) labeling—**match code to docs**).

For continuous distributions,

\[
\mathrm{ES}_{\alpha}(L)=\mathbb{E}[L\mid L\ge\mathrm{VaR}_{\alpha}(L)].
\]

ES is coherent under common conditions; elicitable only in limited senses (pair with VaR for backtesting narratives).

---

## Failure Modes

| Failure | Result |
|---------|--------|
| \(\alpha K\) too small | Noise rankings |
| Wrong sign convention | Inverted “risk” |
| Mixing measures mid-table | Nonsense |
| Liquidity ignored | Paper ES |
| Optimizing ES in-sample | Overfit tails |

---

## How Robber Baron Might Use This (PLANNED)

- Default tail objective component in strategy scoring \(\Phi\).  
- Monte Carlo ES under \(\hat{F}\) as primary research output with CI/bootstrap when feasible.  
- Cross-link [cvar.md](12-risk/cvar) as synonymous in product language only after definitions align.  
- Never market ES as guaranteed loss bounds.

Model ES ≠ profitability.

---

## Related

- [cvar.md](12-risk/cvar)  
- [var.md](12-risk/var)  
- [tail-risk.md](12-risk/tail-risk)  
- [drawdown.md](12-risk/drawdown)  
- [../11-monte-carlo/monte-carlo-overview.md](../11-monte-carlo/monte-carlo-overview.md)  
- [risk-overview.md](12-risk/risk-overview)  
