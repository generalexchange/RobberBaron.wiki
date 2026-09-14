# Factor Portfolio Implementation

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`../13-portfolio/factor-models.md`](13-portfolio/factor-models), [`robust-covariance-shrinkage.md`](robust-covariance-shrinkage), [`equal-risk-contribution-deep-dive.md`](equal-risk-contribution-deep-dive)

---

## Executive Summary

A **factor** is not a portfolio. Implementation requires transforming raw signals into **exposures**, **scores**, **weights**, and **tradable portfolios** — with explicit choices on standardization, neutralization, weighting scheme, turnover, and capacity. The economic thesis and the implementation method are **distinct**.

> **EXTERNAL — Public institutional context**  
> Public asset-manager research distinguishes **market-cap-weighted** factor exposure from **signal-weighted** implementations. See [Vanguard — Building factor-based portfolios](https://corporate.vanguard.com/content/corporatesite/us/en/corp/articles/map-to-building-factor-based-portfolios.html) (**EXTERNAL**, educational only).

---

## Factor Pipeline

```mermaid
flowchart LR
  RAW[Raw characteristics x_i] --> Z[Cross-sectional z-score]
  Z --> WIN[Winsorize / rank]
  WIN --> NEU[Neutralize sector beta]
  NEU --> SIG[Signal s_i]
  SIG --> WGT[Weight scheme]
  WGT --> PORT[Portfolio weights w_i]
  PORT --> TE[Tracking error vs benchmark]
```

---

## Cross-Sectional Standardization

For characteristic $x_i$ across universe $\mathcal{U}_t$:

$$
z_i = \frac{x_i - \bar{x}}{\sigma_x}
$$

Alternatives:

- **Rank** → uniform or normal scores (robust to outliers)
- **Winsorize** at percentiles (e.g., 1%/99%)
- **Missing data policy** — impute, exclude, or sector median fill (each biases results)

---

## Neutralization

Remove unwanted exposures from signals:

$$
s_i^{\text{neu}} = s_i - \beta_{\text{sector}}^\top \hat{\gamma}_{\text{sector}} - \beta_{\text{mkt}} \hat{\gamma}_{\text{mkt}}
$$

Regression-based neutralization (Fama-MacBeth style) or constrained optimization:

$$
\min_w \ (w - w_0)^\top (w - w_0) \quad \text{s.t.} \quad B^\top w = 0
$$

**Beta neutralization** for long-short books requires borrow and financing modeling.

---

## Weighting Schemes

| Scheme | Weights | Trade-offs |
|--------|---------|------------|
| Market-cap | $w_i \propto \text{mcap}_i$ | Low turnover; mega-cap bias |
| Equal weight | $w_i = 1/n$ | Small-cap tilt; higher turnover |
| Signal weight | $w_i \propto s_i^+$ or rank | Concentration; capacity limits |
| Inverse vol | $w_i \propto 1/\sigma_i$ | Defensive tilt |
| Optimized | max $s^\top w - \lambda w^\top \Sigma w$ | Estimation error; see shrinkage |

> **Key insight:** Value implemented cap-weighted vs signal-weighted can have **different returns, TE, and capacity**.

---

## Active Risk and Tracking Error

Against benchmark $w_b$:

$$
\text{TE} = \sqrt{(w - w_b)^\top \Sigma (w - w_b)}
$$

Decompose active return:

$$
r_p - r_b = \alpha + \beta_{\text{active}}^\top f + \epsilon
$$

Factor **crowding** and **decay** appear in OOS $\alpha$, not in IS signal IC alone.

---

## Turnover and Capacity

**Turnover** (one-way, illustrative):

$$
\text{TO}_t = \frac{1}{2} \sum_i |w_{i,t} - w_{i,t-1}|
$$

**Capacity** constraints:

- **Participation rate** vs ADV
- **Market impact** (Almgren-Chriss: [`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss))
- **Short locate** availability for long-short
- **Concentration limits** on names and sectors

High signal weighting → higher turnover → capacity ceiling.

---

## Failure Modes

- **Definitional variation** — "quality" has dozens of definitions
- **Data mining** — factor zoo without multiplicity control
- **Survivorship / look-ahead** in characteristics
- **Tax and jurisdiction** — wash sales, withholding (general disclaimer; not advice)
- **Implementation shortfall** — paper portfolio ≠ executable

---

## Robber Baron Integration (PLANNED)

- L3 Features: PIT characteristics with neutralization registry
- L7 Strategies: factor portfolio templates with turnover/capacity reports
- L14 Backtesting: separate signal research from executable simulation
- Validation: [`../14-backtesting/`](14-backtesting/) overfitting toolkit

---

## References

- Vanguard factor implementation (**EXTERNAL** link above)
- Fama-French data library methodology
- Harvey, Liu & Zhu — factor zoo critique
