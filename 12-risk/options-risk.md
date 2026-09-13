# Options Risk

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Options risk is multidimensional. No single Greek or VaR number replaces pathwise evaluation.

---

## Simple View

**Options risk** bundles directional exposure, convexity, volatility sensitivity, time decay, rates/dividends, jumps, early exercise, and liquidity—into payoffs that are nonlinear and often discontinuous in behavior near strikes and barriers.

Robber Baron exists largely to evaluate these risks under forecast distributions rather than slogans (“theta is income”).

> **IMPORTANT**
> Short premium without tail analysis is incomplete research. Long premium without decay and IV-crush analysis is equally incomplete.

---

## Practical View

### Risk map

| Dimension | Manifestation |
|-----------|---------------|
| Delta / gamma | Spot moves & hedging |
| Vega / volga / vanna | Smile dynamics |
| Theta | Calendar decay vs carry |
| Jump | Gap through strikes |
| Pin / expiry | Weekend & settlement |
| Assignment | American shorts |
| Liquidity | Wing exits |
| Model | Wrong vol surface |

```mermaid
flowchart TB
  Spot[Spot path] --> Pi[Option strategy Π]
  Vol[Vol / smile] --> Pi
  Time[Time] --> Pi
  Jumps[Jumps] --> Pi
  Pi --> Risk[ES / DD / Greeks]
```

### Lab evaluation (PLANNED)

1. Full payoff MC under \(\hat{F}\) with jumps.  
2. Greek profiles vs \(S\) and \(\tau\).  
3. Vol shock scenarios (parallel and skew twists).  
4. Assignment and dividend calendars when relevant.  
5. Cost overlays on multi-leg books.

> **WARNING**
> “Defined risk” spreads are defined only if wings can actually be traded and shorts managed—liquidity and assignment can temporarily undefine them.

> **RESEARCH NOTE**
> Sticky-strike vs sticky-delta matters when bumping spot for scenario P&amp;L—document the rule.

---

## Mathematical View

Value \(V(S,t;\sigma(\cdot),\ldots)\). Differential risk (schematic):

\[
dV \approx \Theta dt+\Delta dS+\tfrac12\Gamma (dS)^2+\nu d\sigma+\cdots
\]

Incomplete under jumps: add \(\Delta V_{\mathrm{jump}}\). Strategy \(\Pi=\sum_i w_i V_i\) aggregates. Risk measures apply to \(\mathcal{L}(\Pi)\) under chosen dynamics.

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Greek-only risk | Misses large moves |
| No jump generator | False calm |
| Mid fills | Fantasy |
| Ignoring DTE effects | Weekend gaps |
| Smile static | Wrong revaluation |

---

## How Robber Baron Might Use This (PLANNED)

- Unified options risk reports: MC tails + Greeks + scenarios.  
- Strategy templates link here from [../10-strategies/](../10-strategies/).  
- Prefer distributional evaluation over folklore income narratives.  
- Status PLANNED—research evaluation, not advice.

Options risk literacy ≠ profitability.

---

## Related

- [tail-risk.md](12-risk/tail-risk)  
- [liquidity-risk.md](12-risk/liquidity-risk)  
- [../09-options/greeks.md](../09-options/greeks.md)  
- [../09-options/jump-risk.md](../09-options/jump-risk.md)  
- [../11-monte-carlo/ml-monte-carlo.md](../11-monte-carlo/ml-monte-carlo.md)  
- [risk-overview.md](12-risk/risk-overview)  
