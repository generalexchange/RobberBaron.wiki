# Beta

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Beta is a linear association summary—not a full risk model and not investment advice.

---

## Simple View

**Beta** measures how much an asset or strategy’s returns tend to move with a benchmark (often a market index) in a linear regression sense. High beta: amplifies benchmark swings. Near-zero beta: little linear co-movement—**not** the same as “riskless.”

Option strategies can print low realized beta in calm regimes and explode nonlinearly in crashes—beta alone misleads.

> **IMPORTANT**
> State the benchmark, return horizon, estimation window, and whether returns are excess returns.

---

## Practical View

### Estimation choices

| Choice | Notes |
|--------|-------|
| OLS vs robust | Outliers / crashes |
| Rolling vs expanding | Regime sensitivity |
| Shrinkage | Toward 1 or peer mean |
| Downside beta | Stress co-movement |
| Options books | Use P&amp;L series carefully |

```mermaid
flowchart LR
  R[Asset / strategy return] --> Reg[Regression]
  M[Benchmark return] --> Reg
  Reg --> Beta[β]
  Reg --> Res[Residual risk]
```

### Lab notes (PLANNED)

1. Report \(\beta\) with residual volatility and \(R^2\).  
2. For strategies, compute beta of \(\Pi\) to market on shared clocks.  
3. Add crash-window beta as a stress diagnostic.  
4. Don’t treat market-neutral greeks as empirical beta proof.  
5. No fabricated Treynor statistics in docs.

> **WARNING**
> “Beta-neutral” at inception drifts as underlying and options move—dynamic.

> **RESEARCH NOTE**
> Index beta ≠ factor exposures; see [factor-risk.md](12-risk/factor-risk).

---

## Mathematical View

\[
r_i=\alpha+\beta r_m+\varepsilon,\qquad
\beta=\frac{\mathrm{Cov}(r_i,r_m)}{\mathrm{Var}(r_m)}.
\]

CAPM interpretive layers are optional theory—Robber Baron need not assume CAPM equilibrium to use \(\beta\) as a descriptive statistic.

For nonlinear \(\Pi(S)\), local \(\beta\approx \Delta_{\mathrm{book}}\cdot S / \mathrm{NAV}\) relative to market—only a snapshot.

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Short windows | Noise |
| Ignoring nonlinearity | False neutrality |
| Lookahead benchmark revisions | Bias |
| Equating low beta with safety | Tail blind |
| Mixing overlapping returns | SE wrong |

---

## How Robber Baron Might Use This (PLANNED)

- Descriptive co-movement diagnostics for strategies and books.  
- Crash beta in stress packs.  
- Companion to residual risk and ES—not a replacement.  
- PLANNED research metric only.

Low beta ≠ profitability.

---

## Related

- [factor-risk.md](12-risk/factor-risk)  
- [portfolio-risk.md](12-risk/portfolio-risk)  
- [performance-ratios.md](12-risk/performance-ratios)  
- [../13-portfolio/factor-exposure.md](../13-portfolio/factor-exposure.md)  
- [risk-overview.md](12-risk/risk-overview)  
