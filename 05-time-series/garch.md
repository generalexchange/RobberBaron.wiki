# GARCH and Conditional Heteroskedasticity

> **Status:** RESEARCH / PLANNED volatility modeling baselines. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`arma.md`](05-time-series/arma), [`stochastic-volatility.md`](05-time-series/stochastic-volatility), [`autocorrelation.md`](05-time-series/autocorrelation), [`../04-statistics/distributions.md`](../04-statistics/distributions.md), [`forecasting.md`](05-time-series/forecasting).

---

## What it is

**GARCH** (Bollerslev, 1986; rooted in Engle’s 1982 ARCH) models time-varying conditional variance as a function of past squared shocks and past variances. It is the default classical language for volatility clustering in daily returns.

---

## Simple View

Big moves breed big moves. Quiet breeds quiet. GARCH is a parsimonious recursion that captures that persistence without claiming to know *why* the news arrived.

> **IMPORTANT**
> GARCH forecasts **volatility**, not direction. Directional strategies that quietly depend on GARCH sizing still need directional validation.

---

## Practical View

### Standard pipeline

1. Fit mean model (constant / ARMA / factor residual)  
2. Fit GARCH(1,1) or EGARCH/GJR for asymmetry  
3. Check standardized residuals \(\hat z_t=r_t/\hat\sigma_t\) ≈ uncorrelated; \(z_t^2\) too  
4. Use Student-\(t\) innovations if Gaussian fails QQ  
5. Evaluate \(\sigma_{t+h|t}\) with QLIKE / MSE on realized vol proxies  

### Realized vol proxies

RV from intraday (when available), absolute returns, Parkinson, etc.—each biased differently. State the proxy.

### Variants (names)

- GARCH(\(p,q\))  
- EGARCH / GJR-GARCH (leverage effect)  
- IGARCH (persistent)  
- DCC for multivariate (Engle) — heavy and fragile  

---

## Mathematical View

### GARCH(1,1)

\[
r_t = \mu_t + \sigma_t z_t, \quad z_t\sim \mathrm{iid}(0,1)
\]

\[
\sigma_t^2 = \omega + \alpha \varepsilon_{t-1}^2 + \beta \sigma_{t-1}^2, \quad \varepsilon_t=r_t-\mu_t
\]

with \(\omega>0\), \(\alpha,\beta\ge 0\), \(\alpha+\beta<1\) for covariance stationarity (stronger conditions for stricter stationarity).

### Persistence

\(\alpha+\beta\) near 1 ⇒ slow mean reversion of variance—common empirically, painful for long-horizon certainty.

### Forecasting

Multi-step variance forecasts recurse to the unconditional variance \(\omega/(1-\alpha-\beta)\) when stationary. Interval forecasts for returns use \(\hat\sigma_{t+h|t}\) and innovation quantile.

---

## Strengths

- Captures vol clustering with few parameters  
- Industry-standard baseline  
- Improves risk and sizing research inputs  

## Weaknesses

- Single-regime persistence can fail in breaks  
- Multivariate DCC unstable in large \(p\)  
- Not a directional oracle  
- Sensitive to mean misspecification and jumps  

---

## Financial applications

- Volatility forecasts for risk / options research comparisons  
- Standardizing returns before ML  
- Monte Carlo shock scaling  
- Position sizing research (not automatic trading)  

---

## Failure modes / features / training / validation / interpretation / cost

**Failure modes:** fitting through structural vol breaks without re-estimation; using squared daily returns as truth; ignoring microstructure at high frequency.  
**Feature requirements:** clean return series; optional exogenous vol drivers (GARCH-X).  
**Training:** rolling re-estimation; constrained optimizers.  
**Validation:** QLIKE on RV; coverage of predictive intervals; compare to EWMA.  
**Interpretation:** half-life of variance shocks \(\approx \log 2/|\log(\alpha+\beta)|\).  
**Computational cost:** low univariate; multivariate costly.

---

## Robber Baron use case (PLANNED)

**Intent:** Univariate GARCH family as mandatory vol baseline; standardized residual feeds to ML; archived \(\sigma_{t+h|t}\) distributions for Monte Carlo.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`stochastic-volatility.md`](05-time-series/stochastic-volatility)  
- [`regime-models.md`](05-time-series/regime-models)  
- [`../07-financial-machine-learning/probability-forecasting.md`](../07-financial-machine-learning/probability-forecasting.md)  

---

*Cluster the variance. Do not pretend it forecasts the sign.*
