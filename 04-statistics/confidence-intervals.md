# Confidence Intervals

> **Status:** RESEARCH / PLANNED interval reporting standards for estimates and forecasts. Not implemented as a service yet.
>
> Brand: **Robber Baron**. Companions: [`hypothesis-testing.md`](04-statistics/hypothesis-testing), [`bootstrap.md`](04-statistics/bootstrap), [`bayesian-statistics.md`](04-statistics/bayesian-statistics), [`../07-financial-machine-learning/calibration.md`](../07-financial-machine-learning/calibration.md).

---

## Simple View

A confidence interval (CI) is a **random interval** computed from data such that, under a model, it covers the true fixed parameter in a prescribed fraction of repeated samples. It is **not** “the probability the parameter sits inside this realized interval” in the frequentist interpretation—that’s a Bayesian credible interval’s job (under a prior).

> **IMPORTANT**
> Saying “we are 95% confident \(\mu\) is in \((a,b)\)” is colloquial. Formally, the *procedure* has 95% coverage. Once \((a,b)\) is realized, frequentist theory is silent about a posterior-like probability without more structure.

---

## Practical View

### When Robber Baron should show intervals

- Estimated mean returns, betas, hazard rates  
- Score differences between models  
- Calibration plots with uncertainty bands  
- Monte Carlo estimation error for a *fixed* model (numerical CI ≠ model risk)  

### Practical construction menu

| Method | Idea | Watch-outs |
|--------|------|------------|
| Wald | \(\hat\theta \pm z_{1-\alpha/2}\widehat{\mathrm{se}}\) | Asymptotics, poor for bounded params |
| Student-\(t\) | Small-sample Gaussian i.i.d. | Dependence breaks it |
| Likelihood ratio | Invert LR tests | Needs regular likelihood |
| Bootstrap percentile / BCa | Resample | Serial dependence → block bootstrap |
| HAC / Newey–West se | Dependent data | Bandwidth choice |

### Reporting checklist

- State nominal level and method  
- State dependence assumptions  
- Separate **estimation uncertainty** from **predictive uncertainty**  
- Never imply CI width alone measures trading risk  

---

## Mathematical View

### Definition

A level \(1-\alpha\) CI for \(\theta\) is a set \(C(X)\) such that

\[
\inf_{\theta} P_\theta\big(\theta \in C(X)\big) \ge 1-\alpha
\]

(ideally equal, for all \(\theta\)—exact vs asymptotic).

### Duality with tests

\(C(x)=\{\theta_0: \text{test of }H_0:\theta=\theta_0\text{ does not reject at level }\alpha\}\).

### Prediction intervals vs confidence intervals

- **CI:** uncertainty about a parameter \(\theta\)  
- **Prediction interval:** uncertainty about a new random \(Y_{\mathrm{new}}\)  

Robber Baron forecasts need predictive intervals / full predictives far more often than parameter CIs. Do not swap labels.

### Bayesian credible intervals

For posterior \(p(\theta\mid y)\), a credible set \(C\) satisfies \(P(\theta\in C\mid y)=1-\alpha\). Different object, different interpretation—label clearly.

### Coverage under misspecification

Sandwich standard errors can restore asymptotic coverage for certain parameters under misspecified likelihoods (White’s heteroskedasticity-consistent ideas; HAC extensions). Coverage for the *pseudo-true* parameter—not “truth” in an ontological sense.

---

## Strengths / weaknesses

**Strengths:** Communicates precision; dual to tests; audit-friendly when method is fixed.  
**Weaknesses:** Misinterpretation epidemic; fragile under dependence; silent about model uncertainty unless expanded (e.g., model-averaged intervals—hard).

---

## Financial applications

- Uncertainty on estimated Sharpe (with heavy caveats; Sharpe sampling distributions are nasty)  
- Interval on relative model scores  
- Communicating that equity premium estimates are wide  

---

## Failure modes

1. Interpreting CI as prediction interval for next-month P&L.  
2. Tiny intervals from overlapping data treated as independent.  
3. Cherry-picking the method that yields significance.  
4. Ignoring that non-stationarity voids long-run coverage claims.  

---

## Robber Baron use case (PLANNED)

**Intent:** Every published scalar research estimate carries method-tagged intervals; forecast products prefer predictive distributions over parameter CIs.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`bootstrap.md`](04-statistics/bootstrap)  
- [`bayesian-statistics.md`](04-statistics/bayesian-statistics)  
- [`../05-time-series/forecasting.md`](../05-time-series/forecasting.md)  

---

*Cover parameters carefully. Predict observables honestly. Label which is which.*
