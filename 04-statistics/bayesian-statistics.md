# Bayesian Statistics

> **Status:** RESEARCH / PLANNED Bayesian forecast and hierarchical modeling track. No MCMC/VI service ships in this repository yet.
>
> Brand: **Robber Baron**. Companions: [`probability.md`](04-statistics/probability), [`conditional-probability.md`](04-statistics/conditional-probability), [`distributions.md`](04-statistics/distributions), [`../07-financial-machine-learning/probability-forecasting.md`](../07-financial-machine-learning/probability-forecasting.md), [`../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md`](../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md).

---

## Simple View

Bayesian statistics treats unknown parameters (and sometimes states) as **random** under a prior, then updates beliefs with data to a **posterior**. Predictions for new observations use the **posterior predictive** distribution—integrating parameter uncertainty rather than pretending a point estimate is true.

For Robber Baron: this is a natural language for “how sure are we?”—if, and only if, priors and likelihoods are scrutinized as modeling choices, not theology.

> **IMPORTANT**
> A tight posterior is not divine certainty. It is the logical consequence of *your* prior and *your* likelihood. Wrong likelihood + confident prior = confident wrongness.

---

## Practical View

### Workflow

1. Write the scientific model: \(y \mid \theta \sim p(y\mid\theta)\)  
2. Write prior \(p(\theta)\) — informed by economic scale, not by hoping for a pretty chart  
3. Compute/approximate posterior \(p(\theta\mid y)\)  
4. Predict via \(p(\tilde{y}\mid y)=\int p(\tilde{y}\mid\theta)p(\theta\mid y)\,d\theta\)  
5. Criticize: prior predictive checks, posterior predictive checks, calibration on time order  

### Priors in finance (practical advice)

| Situation | Prior impulse |
|-----------|----------------|
| Return mean | Skeptical shrinkage toward 0 (equity premium estimation is noisy) |
| Vol parameters | Stay positive; hierarchical across names |
| Sparse signals | Spike-and-slab / horseshoe-style shrinkage (RESEARCH) |
| Regime probs | Dirichlet with care—sticky regimes need dynamics |

### Computation (planned stack options)

- Conjugate closed forms (rare at realistic complexity)  
- MCMC (HMC/NUTS) — gold standard, slower  
- Variational inference — faster, can understate uncertainty  
- Laplace / INLA-style approximations — problem-dependent  

---

## Mathematical View

### Bayes theorem for densities

\[
p(\theta\mid y)=\frac{p(y\mid\theta)p(\theta)}{p(y)}, \qquad p(y)=\int p(y\mid\theta)p(\theta)\,d\theta.
\]

### Conjugacy (example)

Normal likelihood with known variance, normal prior on mean → normal posterior. Beta–Binomial for binary probabilities. These are teaching scaffolds; production models rarely stay conjugate.

### Posterior predictive

\[
p(\tilde{y}\mid y)=\int p(\tilde{y}\mid\theta)\,p(\theta\mid y)\,d\theta.
\]

Point predictions might use posterior mean of \(\tilde{y}\) or of a functional; **decision** theory picks functionals via loss (e.g., pinball loss for quantiles).

### Hierarchical models

\[
y_{ij}\mid\theta_j, \qquad \theta_j\mid\phi, \qquad \phi\sim p(\phi).
\]

Shrinkage across assets/regimes—powerful and easy to mis-specify.

### Model comparison

Bayes factors \(p(y\mid M_1)/p(y\mid M_0)\) are sensitive to priors. Cross-validated log predictive density often more decision-relevant for forecasting (Gelman’s methodological emphasis in the modern Bayesian literature).

### Connection to regularization

MAP estimation with prior \(p(\theta)\propto e^{-\lambda R(\theta)}\) resembles penalized MLE. Full Bayes keeps the whole posterior—closer in spirit to Robber Baron’s uncertainty goals than a single MAP point.

---

## Strengths

- Principled uncertainty propagation  
- Natural hierarchical pooling  
- Online updating narrative (with caveats for misspecification)  
- Clear generative stories for simulation  

## Weaknesses

- Prior sensitivity, especially small \(n\) / weak identification  
- Computational cost and diagnostics burden  
- Easy to overtrust pretty posterior intervals under wrong likelihood  
- Serial dependence complicates i.i.d. likelihoods—need time-series state space ([`../05-time-series/state-space-models.md`](../05-time-series/state-space-models.md))  

---

## Financial applications

- Posterior on drift/vol for sizing research (not auto-trading)  
- Bayesian model averaging across fragile specifications  
- State-space Bayesian filters related to Kalman / particle methods  
- Uncertainty overlays for Monte Carlo scenario generators  

---

## Failure modes

1. Prior that encodes the desired backtest.  
2. Ignoring model uncertainty while obsessing over parameter uncertainty.  
3. i.i.d. likelihood on raw returns with strong dependence.  
4. Reporting posterior means as “signals” without economic translation.  

---

## Feature requirements / training / validation

- Likelihood must respect PIT features  
- Validate with time-forward log scores, not only in-sample marginal likelihood  
- Posterior predictive checks on volatility clustering and tail events  

---

## Interpretation

Posterior intervals answer: “Under this model and prior, which parameters remain plausible?” They do not answer: “Will this strategy make money?”

---

## Computational cost

Can dominate classical point estimation by orders of magnitude (MCMC). Plan budgets; prefer simpler models first.

---

## Robber Baron use case (PLANNED)

**Intent:** Optional Bayesian backends for predictive distributions feeding Monte Carlo; mandatory archival of prior specs and diagnostics.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`hypothesis-testing.md`](04-statistics/hypothesis-testing) — contrasting error-rate logic  
- [`../05-time-series/kalman-filter.md`](../05-time-series/kalman-filter.md)  
- [`../07-financial-machine-learning/calibration.md`](../07-financial-machine-learning/calibration.md)  

---

*Update beliefs. Criticize models. Carry the posterior forward—don’t collapse it prematurely.*
