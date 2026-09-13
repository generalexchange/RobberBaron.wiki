# Factor Risk

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Factor attributions are modeling choices. They are not unique truths about return causation.

---

## Simple View

**Factor risk** decomposes portfolio or strategy variability into exposures to systematic themes—market, rates, credit, vol, momentum, industry, and custom research factors. Instead of only asking “how much risk?”, you ask “risk to *what*?”

For options overlays, factor language must stretch: equity beta, vol factors, and higher-moment sensitivities all matter.

> **IMPORTANT**
> A small residual variance does not mean the model is right—only that your factors absorbed in-sample covariation.

---

## Practical View

### Uses in the lab

| Use | Notes |
|-----|-------|
| Attribution | Explain P&amp;L co-movement |
| Limits research | Caps on factor loadings (hypothetical) |
| Stress | Shock factors, revalue book |
| Orthogonality checks | Correlated “independent” factors |

```mermaid
flowchart LR
  Ret[Returns / Π] --> Fact[Factor model]
  Fact --> Sys[Systematic]
  Fact --> Idio[Idiosyncratic]
  Sys --> Stress[Factor stresses]
```

### Robber Baron notes (PLANNED)

1. Define factors with PIT availability—no lookahead loadings.  
2. For strategies, regress or expand \(\Pi\) on factor shocks from MC.  
3. Treat vol-of-vol / jump factors explicitly for option books.  
4. Compare fundamental, statistical, and macro factor sets as sensitivity.  
5. No fabricated information ratios.

> **WARNING**
> PCA factors renamed poetically (“inflation surprise”) without identification tests mislead narratives.

> **RESEARCH NOTE**
> Short iron condors can look low-beta until a market factor crash coincides with vol spike—multi-factor stress required.

---

## Mathematical View

Linear model:

\[
r = B f + \varepsilon,\qquad
\Sigma \approx B\,\mathrm{Cov}(f)\,B^\top + D.
\]

Portfolio exposure \(w^\top B\). Risk contribution and Euler allocation follow from homogeneous risk measures on \(\Sigma\).

For nonlinear \(\Pi(S)\), local factor risk via Jacobians / bump-and-revalue on factor-driven scenarios may beat linear \(\beta\) alone.

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Lookahead factor data | Fake attribution |
| Omitted vol factor | Misleading equity-only beta |
| Unstable loadings | Regime breaks |
| Too many factors | Overfit |
| Residual treated as safe | Silent concentration |

---

## How Robber Baron Might Use This (PLANNED)

- Factor dashboards for research portfolios and strategy books.  
- Factor-bump scenarios feeding [scenario-analysis.md](12-risk/scenario-analysis).  
- Link to [../13-portfolio/factor-models.md](../13-portfolio/factor-models.md).  
- Keep claims descriptive, not advisory.

Clean factor R² ≠ profitability.

---

## Related

- [portfolio-risk.md](12-risk/portfolio-risk)  
- [beta.md](12-risk/beta)  
- [scenario-analysis.md](12-risk/scenario-analysis)  
- [../13-portfolio/factor-exposure.md](../13-portfolio/factor-exposure.md)  
- [risk-overview.md](12-risk/risk-overview)  
