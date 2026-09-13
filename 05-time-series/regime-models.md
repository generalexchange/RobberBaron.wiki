# Regime Models

> **Status:** RESEARCH / PLANNED regime-switching models and labels. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`state-space-models.md`](05-time-series/state-space-models), [`garch.md`](05-time-series/garch), [`../07-financial-machine-learning/regime-detection.md`](../07-financial-machine-learning/regime-detection.md), [`stationarity.md`](05-time-series/stationarity).

---

## What it is

**Regime models** allow parameters (mean, vol, correlations, signal efficacy) to switch across latent or observed states—bull/bear, high/low vol, risk-on/off. Hamilton (1989) Markov-switching regressions are the classical reference point; threshold models, HSMM, and clustering-based labels are cousins.

---

## Simple View

One Gaussian forever is a lie. Two (or more) alternating worlds is still a lie—but sometimes a usefully smaller lie. The danger is naming regimes after the fact until your backtest purrs.

> **WARNING**
> Regime labels estimated with full-sample information leak. Filtered (causal) probabilities are what live systems may use; smoothed probabilities are for archaeology.

---

## Practical View

### Approaches

| Style | Mechanism |
|-------|-----------|
| Markov-switching | Latent discrete state with transition matrix |
| Threshold / SETAR | Switch when observable crosses threshold |
| Vol quantile regimes | Exogenous bins of realized vol |
| Clustering on features | Unsupervised regimes—validate hard |
| News/RAG context regimes | Qualitative overlays—non-numeric caution |

### Evaluation

- Filtered predictive log-score vs single-regime baseline  
- Stability of transitions  
- Economic value under costs (if claiming strategy link)  
- Sensitivity to number of regimes \(K\)  

---

## Mathematical View

### Hamilton filter sketch

State \(S_t\in\{1,\ldots,K\}\) with \(P(S_t=j\mid S_{t-1}=i)=p_{ij}\). Observation density \(f(y_t\mid S_t=j,\mathcal{F}_{t-1})\). Filter updates state probabilities recursively; likelihood is mixture predictive density.

### Identification

Label switching; rare regimes poorly estimated; transition persistence vs Gaussian mixtures without Markov structure.

---

## Strengths / weaknesses

**Strengths:** Captures breaks; interpretable “weather maps.”  
**Weaknesses:** Overfitting \(K\); unstable transitions; false storytelling; multivariate switching hard.

---

## Financial applications / failure modes / features / training / validation / interpretation / cost

**Applications:** vol regime sizing research; conditional model selection; correlation regime stress.  
**Failure modes:** painting regimes with future returns; too many states.  
**Features:** returns/vol; optional macro; PIT exogenous.  
**Training:** EM / MCMC; multiple starts.  
**Validation:** causal filtering only for live-like claims.  
**Interpretation:** \(P(S_t\mid\mathcal{F}_t)\) as soft labels.  
**Computational cost:** moderate to high.

---

## Robber Baron use case (PLANNED)

**Intent:** Regime probabilities as optional conditioning inputs and evaluation strata; hard labels never trained on future P&L. Cross-link [`../07-financial-machine-learning/regime-detection.md`](../07-financial-machine-learning/regime-detection.md).

**Implementation status:** **PLANNED**.

---

## Related pages

- [`garch.md`](05-time-series/garch)  
- [`../07-financial-machine-learning/regime-detection.md`](../07-financial-machine-learning/regime-detection.md)  

---

*Two worlds beat one—until you invent seven.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching regime models to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, regime models is decoration. With them, regime models becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce regime models as a competing hypothesis class.
5. **Refuse** to discuss "signals" until walk-forward deltas exist.

> **IMPORTANT**
> Robber Baron onboarding should grade researchers on protocol adherence before model cleverness. Cleverness without protocol is how libraries fill with beautiful lies.

---

## Extended Practical Level — Research checklist

### Pre-fit gate

- [ ] Dataset version / Floppydisk snapshot id recorded
- [ ] Feature manifest hashed; PIT rules reviewed
- [ ] Label interval graph available (for purge/embargo)
- [ ] Primary metric + baselines pre-registered
- [ ] Search budget M (models × hypers × features) declared
- [ ] Random seeds fixed for archive reproducibility

### Fit gate

- [ ] Nested time validation for hyperparameters
- [ ] Scaling/imputation fit inside folds only
- [ ] Residuals / calibration inspected on validation folds
- [ ] Leakage unit smoke tests executed

### Post-fit gate

- [ ] Outer walk-forward scores vs baselines tabulated by era
- [ ] Regime-stratified metrics (high/low vol) reported
- [ ] Failure cases archived (dates where model collapsed)
- [ ] Claim type labeled: predictive vs causal vs descriptive
- [ ] Implementation status remains **PLANNED** until code exists—docs are not runtime

### Operational anti-patterns

| Anti-pattern | Replace with |
|--------------|--------------|
| Shuffle K-fold | Purged walk-forward |
| Tune on test | Nested outer holdout |
| Report best seed only | Seed distribution |
| Narrative without metrics | Injected quant artifacts |
| "Significant" after shopping | Multiplicity ledger |

> **RESEARCH NOTE**
> Classical time-series baselines remain mandatory peers for any neural or foundation-model candidate on the same target.

---

## Extended Mathematical Level — Formal sketch

Let samples be time-indexed pairs (x_t, y_{t,h}) with dependence. A learner produces f_{θ,t} using only information legally in I_t after purge rules. Predictive evaluation uses a proper scoring rule S (or a registered point loss ℓ):

$$
\widehat{\mathrm{Skill}} = \frac{1}{|\mathcal{T}|}\sum_{t\in\mathcal{T}} \Big( S(P^{\mathrm{base}}_t, y_{t,h}) - S(P^{\mathrm{model}}_t, y_{t,h}) \Big)
$$

Positive skill means improvement versus baseline on the outer test times T. Dependence across t implies that naive standard errors on skill are optimistic—use block/HAC thinking for inference.

Capacity control enters either as explicit penalties or as early-stopping / posterior concentration. None of these repair leakage: if x_t is not F_t-measurable, skill is counterfeit.

### Connection to decision layers

Robber Baron separates:

1. **Forecast law** P_t from regime models (or ensemble)
2. **Decision map** π(P_t, risk state) in strategy/risk services
3. **Evaluation** of both forecast skill and economic value under costs

ADR-008 intent: do not collapse (1) into a naked trade id.

---

## Failure anthology (expanded)

1. **Silent horizon mismatch** — model trained on h=1, deployed as if h=5.
2. **Vol regime mirage** — skill only in calm years; crash years omitted from summary tables.
3. **Feature store clock bug** — same-bar close used to predict same-bar return.
4. **Meta-label theater** — filters winners without counting skipped mass.
5. **Foundation-model exemption fallacy** — skipping ARIMA/GARCH gates because a paper looked strong on non-market data.
6. **LLM numeric freestyle** — language layer invents a Sharpe; quant archive does not contain it.

Each deserves an incident template in research context RAG.

---

## Robber Baron integration notes (PLANNED)

| Integration point | Role of this topic |
|-------------------|--------------------|
| Research methodology | Hypothesis class entry |
| Forecast evaluation service | Candidate emitter |
| Monte Carlo | Optional distributional input |
| RAG/CAG | Explanation assist only |
| General.exchange downstream | Never direct, unvalidated |

**Software status:** **PLANNED / RESEARCH**. No claim of implemented estimators, endpoints, or live metrics in this repository.

---

## Further reading compass (name/year only)

Consult primary literature appropriate to the method family; do not paste textbook proofs into this repo. Pair every external claim with an internal validation plan. Cont (2001) stylized facts remain a useful humility check for return modeling. Methodology discipline aligns with Robber Baron research-methodology docs.

---

*Protocol before prowess. Baselines before bravado. Planned code—present standards.*
