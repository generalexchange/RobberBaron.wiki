# Performance Ratios

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Ratios compress path history into slogans. They are not proof of skill, and this project publishes no fake Sharpe tables.

---

## Simple View

**Performance ratios**—Sharpe, Sortino, Calmar, information ratio, and kin—divide a reward summary by a risk summary. They are convenient, comparable, and profoundly abusable. Change the sample, annualization, or risk definition and the leaderboard reshuffles.

Robber Baron may compute ratios in research for **relative diagnostics** under declared conventions—never as marketed proof of alpha.

> **IMPORTANT**
> Verification pipelines that print a Sharpe do not make that Sharpe real out of sample. Verification ≠ profitability.

---

## Practical View

### Common ratios (definitions vary—lock yours)

| Ratio | Schematic |
|-------|-----------|
| Sharpe | Excess mean / volatility |
| Sortino | Excess mean / downside deviation |
| Calmar | Return / \|max drawdown\| |
| Information | Active return / tracking error |
| Omega | Probability-weighted gains vs losses |

```mermaid
flowchart LR
  Ret[Return summary] --> Ratio[Performance ratio]
  Risk[Risk summary] --> Ratio
  Ratio --> Rank[Research ranking only]
```

### Lab rules (PLANNED)

1. Declare return frequency, annualization, risk-free proxy, and sample window.  
2. Prefer reporting full distributions (ES, MDD) beside any ratio.  
3. Ban leaderboard tuning on the reporting window.  
4. Bootstrap ratio uncertainty when showing comparisons.  
5. **Docs and demos must not invent numerical Sharpes.**

> **WARNING**
> High Sharpe on short samples of short-premium strategies often precedes a tail event.

> **RESEARCH NOTE**
> For options, P&amp;L skewness makes mean/vol ratios especially incomplete—pair with ES.

---

## Mathematical View

Sharpe (one form):

\[
\mathrm{SR}=\frac{\mathbb{E}[R-R_f]}{\sqrt{\mathrm{Var}(R)}}.
\]

Estimated \(\widehat{\mathrm{SR}}\) is noisy; significance tests exist (Lo, etc.) under assumptions easily broken by serial correlation and selection bias.

Multiple testing across strategies inflates the maximum observed Sharpe—see [../14-backtesting/data-snooping.md](../14-backtesting/data-snooping.md).

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Unstated annualization | Incomparable |
| Survivorship samples | Inflated |
| Nonstationarity | Misleading |
| Ratio-only dashboards | Tail blindness |
| Fake demo numbers | Trust destruction |

---

## How Robber Baron Might Use This (PLANNED)

- Optional diagnostic ratios with uncertainty, never as sole \(\Phi\).  
- Emphasize ES and drawdown in strategy scoring.  
- Enforce “no fabricated metrics” in documentation and UI fixtures.  
- Treat out-of-sample ratio decay as expected until proven otherwise.

A ratio ≠ profitability.

---

## Related

- [drawdown.md](12-risk/drawdown)  
- [expected-shortfall.md](12-risk/expected-shortfall)  
- [kelly.md](12-risk/kelly)  
- [../14-backtesting/overfitting.md](../14-backtesting/overfitting.md)  
- [risk-overview.md](12-risk/risk-overview)  
