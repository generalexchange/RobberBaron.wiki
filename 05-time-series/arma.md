# ARMA Models

> **Status:** RESEARCH / PLANNED classical mean-model baselines. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`arima.md`](05-time-series/arima), [`autocorrelation.md`](05-time-series/autocorrelation), [`partial-autocorrelation.md`](05-time-series/partial-autocorrelation), [`garch.md`](05-time-series/garch), [`forecasting.md`](05-time-series/forecasting).

---

## What it is

**ARMA(\(p,q\))** models a weakly stationary series as autoregressive plus moving-average noise. It is the workhorse linear mean model of classical time series (Box–Jenkins tradition).

---

## Simple View

Tomorrow is a linear function of recent values and of recent shocks. That is often too small a story for returns’ *magnitude*, but it is the correct first control for *linear* mean dynamics and for residualization before vol models.

---

## Practical View

### Workflow

1. Transform to approximate stationarity  
2. Inspect ACF/PACF  
3. Fit candidate \((p,q)\) by MLE  
4. Residual diagnostics  
5. Forecast with intervals under Gaussian or bootstrap innovations  
6. **Always** compare to naive baselines (historical mean, last value) on walk-forward metrics  

### Finance reality

Equity index returns: ARMA coefficients often tiny. Still fit—tiny OOS gains beat silent assumptions. Microstructure or certain alternative series may show more AR structure.

---

## Mathematical View

### Equation

\[
X_t - \phi_1 X_{t-1}-\cdots-\phi_p X_{t-p}
= \varepsilon_t + \theta_1\varepsilon_{t-1}+\cdots+\theta_q\varepsilon_{t-q}
\]

with \(\{\varepsilon_t\}\) white noise (often assumed i.i.d. \(\mathcal{N}(0,\sigma^2)\) for Gaussian MLE).

### Causality & invertibility

Roots of AR polynomial outside unit circle ⇒ causal stationary solution. MA roots outside ⇒ invertibility. Identification requires attention to these constraints in estimation.

### Estimation

Conditional / exact Gaussian MLE; CSS. Information criteria for order—useful but OOS is king for Robber Baron.

### Forecasts

Linear predictors from the ARMA recursion; MSE-optimal among linear forecasts under correct specification. Multi-step forecasts mean-revert to the unconditional mean for stationary causal ARMA.

---

## Strengths

- Interpretable, fast, standard  
- Strong baseline discipline  
- Clean residual pipeline into GARCH  

## Weaknesses

- Linear conditional mean only  
- Poor match to vol clustering unless extended  
- Parameter instability across regimes  
- Gaussian intervals understate tails  

---

## Financial applications / failure modes / features / training / validation / interpretation / cost

**Applications:** residualization; short-horizon mean baselines; rates/alternative series with stickiness.  
**Failure modes:** fitting on prices without differencing; ignoring breaks; overparameterizing.  
**Features:** univariate series; exogenous ARMAX later.  
**Training:** expanding/rolling windows.  
**Validation:** walk-forward RMSE/MAE/CRPS vs naive.  
**Interpretation:** half-lives of AR dynamics; economic size of coefficients.  
**Cost:** low.

---

## Robber Baron use case (PLANNED)

**Intent:** ARMA (and seasonal cousins) auto-fit as mandatory baselines in forecasting experiments; results cannot claim neural victory without beating them on pre-registered metrics.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`arima.md`](05-time-series/arima)  
- [`garch.md`](05-time-series/garch)  
- [`../06-machine-learning/time-series-foundation-models.md`](../06-machine-learning/time-series-foundation-models.md)  

---

*Linear, humble, mandatory.*
