# Regression (Statistical)

> **Status:** RESEARCH / PLANNED classical regression toolkit inside research notebooks and baselines. Distinct from ML regression page in spirit but overlapping math—see also [`../06-machine-learning/regression.md`](../06-machine-learning/regression.md).
>
> Brand: **Robber Baron**. Companions: [`correlation.md`](04-statistics/correlation), [`hypothesis-testing.md`](04-statistics/hypothesis-testing), [`../06-machine-learning/lasso.md`](../06-machine-learning/lasso.md), [`../07-financial-machine-learning/leakage.md`](../07-financial-machine-learning/leakage.md).

---

## Simple View

Regression estimates **how the conditional mean (or another conditional functional) of \(Y\) moves with \(X\)**. In finance it is the Swiss Army knife: factor models, signal decay studies, hedge ratios, residualization before ML.

It is also the Swiss Army knife of self-deception when residuals are dependent, relationships are unstable, and features peek into the future.

> **IMPORTANT**
> A high in-sample \(R^2\) on returns is often a confession of leakage or overlapping labels—not a triumph.

---

## Practical View — L1 Simple / L2 Practical / L3 Math combined structure

### L1 — What you are fitting

\[
Y = X\beta + \varepsilon
\]

is a *linear projection* story. Even if the true conditional mean is nonlinear, OLS targets the best linear predictor under squared loss (population projection).

### L2 — Practitioner workflow

1. Define \(Y_{t+h}\) with horizon and costs policy if economic  
2. Ensure \(X_t\) known at \(t\) (PIT)  
3. Start with OLS + HAC se + residual diagnostics  
4. Add regularization when \(p\) large ([`../06-machine-learning/ridge.md`](../06-machine-learning/ridge.md), lasso, elastic net)  
5. Walk-forward validate; refuse random K-fold on time series  

**Diagnostics:** residual plots vs time, ACF of residuals, QQ, leverage/Cook, recursive \(\hat\beta_t\), Chow-style breaks (classical names).

### L3 — Mathematics

**OLS estimator**

\[
\hat\beta=(X^\top X)^{-1}X^\top Y
\]

when \(X^\top X\) invertible. Projection geometry: \(\hat Y = P_X Y\) with \(P_X=X(X^\top X)^{-1}X^\top\).

**Gauss–Markov:** among linear unbiased estimators, OLS has minimal variance under spherical errors—assumptions rarely literal for returns.

**Asymptotics:** under suitable conditions \(\sqrt{n}(\hat\beta-\beta)\Rightarrow\mathcal{N}(0,V)\). With heteroskedasticity/autocorrelation, use sandwich/HAC \(V\).

**GLS / WLS:** when \(\mathrm{Var}(\varepsilon)=\Omega\) known structure; feasible GLS estimates \(\Omega\).

**Nonlinear least squares / GLM:** logistic, Poisson—see ML counterparts.

**Partialling out / Frisch–Waugh–Lovell:** multivariate coefficients equal univariate regression of residualized \(Y\) on residualized regressor—useful for intuition and for modern ML orthogonalization tricks.

---

## Strengths

- Interpretable coefficients (when identified)  
- Fast, auditable baselines  
- Clear residual analytics  
- Bridge to causal *thinking* (still not automatic causality)  

## Weaknesses

- Linearity / correct specification fragile  
- Dependent errors invalidate naive se  
- Multicollinearity inflates variance  
- Easy data mining across factor zoos  

---

## Financial applications

- Factor regressions (academic and proprietary factors—multiple testing!)  
- Hedge ratio estimation  
- Residual returns as ML targets  
- Event studies (careful with clustering and horizons)  

---

## Failure modes / feature requirements / training / validation

**Failure:** look-ahead in \(X\); overlapping \(Y\); omitting regime; interpreting \(\beta\) as invariant law.  
**Features:** scaled, PIT, documented units.  
**Training:** optionally rolling/expanding windows.  
**Validation:** OOS \(R^2\) can be negative—and that is informative. Compare to baselines (historical mean).  
**Interpretation:** economic magnitude per unit \(X\), not just \(t\)-stats.  
**Cost:** OLS tiny; HAC and large-\(p\) methods moderate.

---

## Robber Baron use case (PLANNED)

**Intent:** OLS/HAC and regularized linear models are mandatory baselines before complex ML claims; residualization utilities shared across research.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`../06-machine-learning/regression.md`](../06-machine-learning/regression.md)  
- [`../06-machine-learning/logistic-regression.md`](../06-machine-learning/logistic-regression.md)  
- [`../07-financial-machine-learning/regularization.md`](../07-financial-machine-learning/regularization.md)  

---

*Linearity is a tool. Residual truthfulness is the craft.*
