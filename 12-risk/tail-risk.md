# Tail Risk

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Tail descriptions are model essays about extremes—not prophecies.

---

## Simple View

**Tail risk** is the hazard that lives in the far regions of a loss distribution: crashes, gaps, vol explosions, correlation breakdowns. Average performance can look fine while the tails quietly own the long-run outcome—especially for short-premium option structures.

Robber Baron’s research stance: make tails first-class. If your toolkit stops at means and Sharpe-like ratios, you are reading the wrong chapter.

> **IMPORTANT**
> “Tail” is not a single number. It is a family of behaviors: heaviness, asymmetry, dependence in joint extremes, and path clustering.

---

## Practical View

### Lenses on tails

| Lens | Tool |
|------|------|
| Quantile | VaR |
| Tail average | ES / CVaR |
| Shape | EVT / Hill estimators (careful) |
| Dynamics | Jump intensity, SV bursts |
| Joint | Copula extremes, factor crashes |
| Path | Drawdown cliffs |

```mermaid
flowchart TB
  Center[Central mass] --> Mean[Means / medians]
  Tails[Tails] --> ES[ES / VaR]
  Tails --> Jump[Jumps / gaps]
  Tails --> Stress[Stress scenarios]
```

### Lab practices (PLANNED)

1. Always show ES + drawdown with strategy scores.  
2. Include at least one heavy-tail or jump generator beside GBM.  
3. Use IS when \(\alpha\) events are rare under the model.  
4. Document whether tails are historical, parametric, or forecast-driven.  
5. Refuse single-path crash storytelling as “proof.”

> **WARNING**
> Fitting a tail index on a short sample and extrapolating to millennial crashes is fragile science—label uncertainty.

> **RESEARCH NOTE**
> Implied vol smiles encode risk-neutral tail shapes; real-world forecast tails can differ. Don’t mix \(\mathbb{Q}\)-smile lore into \(\hat{\mathbb{P}}\) ES without a bridge.

---

## Mathematical View

Heavy tails: \(\mathbb{P}(|X|>x)\sim x^{-\alpha}L(x)\) with slowly varying \(L\). Moment existence fails for orders \(\ge\alpha\).

Regular variation and EVT give asymptotic excess distributions (GPD), used cautiously for high thresholds \(u\).

For portfolio losses \(L= -\Pi\), tail dependence between names can dominate diversification claims:

\[
\lambda_u=\lim_{u\to 1}\mathbb{P}(U_2>u\mid U_1>u)
\]

on uniform margins—nonzero \(\lambda\) means diversification fades in crises.

---

## Failure Modes

| Failure | Outcome |
|---------|---------|
| Gaussian comfort | Understated crash P&amp;L |
| Smile-as-real-world | Measure confusion |
| Under-sampled MC tails | Lucky short premium |
| Ignoring liquidity in tails | Fantasy exits |
| EVT overconfidence | Spurious precision |

---

## How Robber Baron Might Use This (PLANNED)

- Mandate multi-generator tail batteries for strategy evaluation.  
- Link forecast \(\hat{F}\) explicitly to tail functionals.  
- Prefer ES + stress + drawdown over VaR-only.  
- Educate: short theta is often long tail risk.

Tail awareness ≠ profitability.

---

## Related

- [var.md](12-risk/var)  
- [expected-shortfall.md](12-risk/expected-shortfall)  
- [stress-testing.md](12-risk/stress-testing)  
- [../09-options/fat-tails.md](../09-options/fat-tails.md)  
- [../09-options/jump-risk.md](../09-options/jump-risk.md)  
- [risk-overview.md](12-risk/risk-overview)  
