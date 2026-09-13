# Objective Functions

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Label:** All numeric weightings below are **ILLUSTRATIVE**, not tuned production defaults and not claims of optimality.

---

## Simple View

An **objective function** \(\Phi\) compresses a P&amp;L distribution into a score for ranking candidates. Different \(\Phi\) prefer different behaviors (tail aversion, return seeking, stability). There is no universal “correct” \(\Phi\).

> **IMPORTANT**
> Maximizing \(\Phi\) on historical simulations is not proof of future profit. Verification of the scoring code ≠ profitability.

---

## Practical View

### ILLUSTRATIVE weighted score

\[
s = w_1 \widehat{\mathbb{E}}[\Pi] - w_2 \widehat{\mathrm{ES}}_{0.05}(-\Pi) - w_3 \widehat{\mathrm{DD}} - w_4 \widehat{\mathrm{Cost}}
\]

with \(w_i\ge 0\) summing to 1 in a normalized variant—or free positive weights in research configs.

| Term | Intent |
|------|--------|
| Mean P&amp;L | Central tendency (fragile) |
| ES / CVaR | Tail loss aversion |
| Drawdown | Path pain |
| Cost | Friction realism |

```mermaid
flowchart LR
  Dist[P&L distribution] --> Phi[Φ]
  Phi --> Score[Score s]
  Constraints[Hard constraints] --> Gate[Feasible?]
  Score --> Rank[Rank]
  Gate --> Rank
```

> **WARNING**
> Publishing a leaderboard without disclosing \(\Phi\) invites metric gaming.

### Robber Baron (PLANNED)

- Version \(\Phi\) beside results.  
- Multi-objective fronts may replace single scores.  
- Never ship a silent default that looks like a profit guarantee.

---

## Mathematical View

\(\Phi:\mathcal{M}(\mathbb{R})\to\mathbb{R}\) on laws of \(\Pi\). Coherent risk measures (e.g. ES) have axiomatic appeal; Sharpe-like ratios have known weaknesses—see [../12-risk/performance-ratios.md](../12-risk/performance-ratios.md).

Constraints \(R(\pi)\in\mathcal{A}\) are not soft weights; they are feasibility gates.

---

## Related

- [strategy-selection-engine.md](10-strategies/strategy-selection-engine)  
- [../12-risk/cvar.md](../12-risk/cvar.md)  
- [../12-risk/kelly.md](../12-risk/kelly.md)  
