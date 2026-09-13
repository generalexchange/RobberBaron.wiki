# Confidence Intervals

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** A confidence interval quantifies uncertainty in an estimator under sampling assumptions—not uncertainty about the future market.

---

## Simple View

A point estimate without an interval is a dare. **Confidence intervals (CIs)** say: under repeated sampling from the same model, intervals built this way would cover the true model functional at a stated rate. They are statements about the **procedure**, in the classical frequentist reading—not magical bands that “contain the future.”

In Robber Baron Monte Carlo, CIs mainly capture **Monte Carlo error** (and sometimes parameter-estimation error if included). They do not automatically include model risk.

> **IMPORTANT**
> Tight CI + wrong model = precisely wrong. Always pair numerical CIs with model-stress narratives.

---

## Practical View

### What to interval

| Estimand | Typical CI approach |
|----------|---------------------|
| Mean P&amp;L / price | Normal SE or bootstrap |
| Probability of event | Wilson / bootstrap |
| VaR | Order-statistic / bootstrap (careful) |
| ES | Bootstrap or IS-aware methods |

### Lab rules (PLANNED)

1. Report estimate ± CI with \(K\) and method.  
2. Don’t use IID formulas for antithetic pairs or QMC without adjustment.  
3. For tails, prefer bootstrap or dedicated theory over naive normal CI.  
4. Separate MC CI from parameter posterior intervals when Bayesian.  
5. No fabricated “95% chance of profit” marketing language.

```mermaid
flowchart LR
  Samples[MC samples] --> Est[Point estimate]
  Samples --> SE[SE / bootstrap]
  SE --> CI[Confidence interval]
  Model[Model risk] -.->|not included automatically| CI
```

> **RESEARCH NOTE**
> Prediction intervals for future P&amp;L under \(\hat{F}\) are different objects from CIs for \(\mathbb{E}_{\hat F}[\Pi]\). Label which you mean.

> **WARNING**
> Peeking at data until the CI excludes zero is optional stopping and wrecks coverage.

---

## Mathematical View

For IID samples with finite variance, approximate \(95\%\) CI for the mean:

\[
\hat\mu_K\pm z_{0.975}\frac{s_K}{\sqrt{K}}.
\]

Coverage is asymptotic. Bootstrap percentile or BCa intervals help skewness.

For a quantile \(q_\alpha\), sampling variability is larger; density near the quantile drives the SE. ES CIs are subtler still.

Bayesian credible intervals answer a different question (posterior probability under a prior). Don’t mix vocabularies casually.

---

## Failure Modes

| Failure | Effect |
|---------|--------|
| IID SE on dependent draws | Miscoverage |
| CI as prediction interval | Overconfidence about live P&amp;L |
| Ignoring bias | Interval around wrong center |
| Optional stopping | Invalid coverage |
| Tiny \(K\) normal CI for ES | Fantasy precision |

---

## How Robber Baron Might Use This (PLANNED)

- Mandate CIs (or SE) alongside Monte Carlo means in ResearchResult.  
- Use bootstrap suites for VaR/ES with documented resampling scheme.  
- Display model-stress bands **separately** from MC CIs.  
- Educate consumers: numerical confidence ≠ investment confidence.

Honest intervals ≠ profitability.

---

## Related

- [convergence.md](11-monte-carlo/convergence)  
- [variance-reduction.md](11-monte-carlo/variance-reduction)  
- [../12-risk/var.md](../12-risk/var.md)  
- [../12-risk/expected-shortfall.md](../12-risk/expected-shortfall.md)  
- [../04-statistics/confidence-intervals.md](../04-statistics/confidence-intervals.md)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
