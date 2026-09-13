# Probability Distributions

> **Status:** RESEARCH catalog / PLANNED distributional forecast library. No fitted distribution service exists in-repo yet.
>
> Brand: **Robber Baron**. Companions: [`probability.md`](04-statistics/probability), [`descriptive-statistics.md`](04-statistics/descriptive-statistics), [`../05-time-series/garch.md`](../05-time-series/garch.md), [`../07-financial-machine-learning/probability-forecasting.md`](../07-financial-machine-learning/probability-forecasting.md).

---

## Simple View

A **distribution** is a full shape for uncertainty—not just a mean. Finance cares about shapes because:

- Losses live in tails  
- Options prices care about the whole risk-neutral law (related but not identical to physical laws)  
- Strategies that size on variance blow up when tails are heavier than assumed  

Common families (Gaussian, Student-\(t\), Laplace, mixture, empirical) are **tools**, not identities of the market.

> **WARNING**
> “Returns are normal” is a teaching convenience that fails at the exact moments risk management cares about. Use Gaussian baselines; do not worship them.

---

## Practical View

### Choosing a working family

| Goal | Often-used families | Caveat |
|------|---------------------|--------|
| Teaching / CLT intuition | Gaussian | Thin tails |
| Daily equity returns | Student-\(t\), skewed-\(t\), mixtures | Parameters wander |
| High-frequency increments | Cont–Bouchaud style heuristics, jumps | Microstructure noise |
| Durations / waiting times | Exponential, Weibull, Hawkes (process) | Clustering |
| Counts | Poisson, NegBin | Overdispersion |
| Vol of vol / positive quantities | Lognormal, Gamma, InvGamma | Misspecification |

**Practical protocol (PLANNED):**

1. Plot histogram + QQ vs candidates  
2. Fit with explicit likelihood or matching quantiles  
3. Score with proper scoring rules on **held-out time** (not in-sample AIC alone)  
4. Stress: contaminate with a jump day and re-fit  

### Mixtures and empiricism

When no parametric family wins cleanly, use:

- Empirical distribution / historical simulation  
- Kernel density (bandwidth sensitive)  
- Semi-parametric: parametric body + EVT tails (RESEARCH)  

---

## Mathematical View

### Gaussian \(\mathcal{N}(\mu,\sigma^2)\)

Density:

\[
f(x)=\frac{1}{\sqrt{2\pi}\sigma}\exp\Big(-\frac{(x-\mu)^2}{2\sigma^2}\Big).
\]

Stable under addition of independents; CLT attractor under regularity. Excess kurtosis \(0\).

### Student-\(t_\nu(\mu,\sigma)\)

Heavier tails; variance finite only for \(\nu>2\); kurtosis finite only for \(\nu>4\). As \(\nu\to\infty\), approaches Gaussian. Popular for returns *conditional on* a scale (often after GARCH standardization—see Bollerslev and related GARCH literature).

### Laplace (double exponential)

Density \(\propto e^{-|x-\mu|/b}\). Sharper peak, exponential tails—sometimes a better visual match than Gaussian for daily returns, still not a law of nature.

### Lognormal

If \(\log X \sim \mathcal{N}\), then \(X>0\). Used for prices under GBM folklore (Black–Scholes world)—physical log-returns still show jumps and stochastic vol.

### Bernoulli / Binomial / Bernoulli-logit path

Binary outcomes (up/down) connect to logistic regression ([`../06-machine-learning/logistic-regression.md`](../06-machine-learning/logistic-regression.md)) and calibration.

### Multivariate normal

\[
f(\mathbf{x}) = (2\pi)^{-d/2}|\Sigma|^{-1/2}\exp\big(-\tfrac12(\mathbf{x}-\mu)^\top\Sigma^{-1}(\mathbf{x}-\mu)\big).
\]

Elliptical dependence: correlation fully describes dependence. Reality: tail dependence, copulas (RESEARCH extension)—do not assume Gaussian copulas for crash co-movement.

### Exponential family sketch

Many MLE-friendly models sit in exponential families:

\[
f(x\mid\theta)=h(x)\exp\big(\eta(\theta)\cdot T(x)-A(\theta)\big).
\]

Useful for recognizing conjugacy in Bayesian work ([`bayesian-statistics.md`](04-statistics/bayesian-statistics)).

### Heavy tails and stable laws

Infinite-variance stable distributions appear in older “fractal market” discussions; they are mathematically delicate and empirically contested as literal data-generating processes. Treat as **hypothesis class**, not default.

---

## Financial applications

| Task | Distributional role |
|------|---------------------|
| Predictive density for returns | Score with log score / CRPS |
| Monte Carlo P&L | Sample paths from joint laws |
| Option comparison | Contrast physical vs risk-neutral (careful) |
| Stress tests | Inflate tails / mixture crash component |
| Label noise models | Bernoulli with time-varying \(p_t\) |

---

## Failure modes

1. Fitting on full sample then “validating” on a random subset of the same days.  
2. Ignoring serial dependence—i.i.d. MLE standard errors lie.  
3. Using Gaussian VaR after observing \(\hat{\nu}\approx 4\) in Student fits.  
4. Treating risk-neutral implied distributions as physical forecasts.  
5. Parameter instability: a great 2017 fit dies in 2020.

---

## Feature / data requirements

- Clean, PIT series; known bar clock  
- Enough observations for tail parameters (fourth moments need *lots*)  
- Explicit handling of zeros, halted days, corporate actions  

---

## Training / fitting considerations

- MLE vs method of moments vs quantile matching—state which  
- Regularize extreme \(\nu\) estimates (floor degrees of freedom)  
- Prefer conditional models (mean + vol dynamics) over raw i.i.d. fits for returns  

---

## Validation

- Time-based holdouts  
- Probability integral transform (PIT) histograms for density forecasts  
- Compare to naive baselines: historical empirical, Gaussian with rolling \(\sigma\)  

---

## Interpretation

Parameters are **compressed stories**. \(\nu=5\) means “heavy tails relative to Gaussian,” not “the market’s true tail index is 5.”

---

## Computational cost

Closed-form densities: cheap. Mixture EM: moderate. EVT threshold selection: human-in-loop expensive. Simulation from fitted laws: cheap relative to path-dependent strategy MC.

---

## Robber Baron use case (PLANNED)

**Intent:** Distributional forecast objects with family tag, parameters, PIT diagnostics, and baseline comparison artifacts archived per research run.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`descriptive-statistics.md`](04-statistics/descriptive-statistics)  
- [`../05-time-series/garch.md`](../05-time-series/garch.md)  
- [`../05-time-series/stochastic-volatility.md`](../05-time-series/stochastic-volatility.md)  
- [`bootstrap.md`](04-statistics/bootstrap)  

---

*Shapes matter. Families are hypotheses. Score them out of sample.*
