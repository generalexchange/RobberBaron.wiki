# Model Selection

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`feature-selection.md`](06-machine-learning/feature-selection), [`ensembles.md`](06-machine-learning/ensembles), [`../05-time-series/forecasting.md`](../05-time-series/forecasting.md), [`../07-financial-machine-learning/purged-cv.md`](../07-financial-machine-learning/purged-cv.md), [`../07-financial-machine-learning/multiple-testing.md`](../07-financial-machine-learning/multiple-testing.md).

---

## What it is

**Model selection** chooses among hypothesis classes, hyperparameters, and feature sets using a protocol that estimates future predictive risk—not in-sample comfort.

---

## Simple View

Many models enter. Few should leave. The bouncer is walk-forward validation with baselines and a multiplicity policy—not the loudest backtest.

---

## Practical View

### Selection layers

1. **Family gate:** must beat naive + classical baselines on registered scores  
2. **Hyperparameter search:** constrained budget; nested in time  
3. **Stability:** performance across eras/regimes  
4. **Complexity tax:** prefer simpler within noise  

### Nested walk-forward

Outer loop: test eras. Inner loop: hyperparams. Never tune on outer test. See ADR-010 intent.

---

## Mathematical View

AIC/BIC approximate predictive criteria under i.i.d.-ish assumptions—useful clues, insufficient for markets. Cross-validation estimates risk; purged CV adapts to overlapping labels (López de Prado methodological emphasis—conceptual citation).

False discovery control when many models searched ([`../07-financial-machine-learning/multiple-testing.md`](../07-financial-machine-learning/multiple-testing.md)).

---

## Strengths / weaknesses / finance / failure / features / training / validation / interpretation / cost

**Strengths:** Formalizes competition; reduces guru culture.  
**Weaknesses:** Still gameable via protocol violations; expensive.  
**Applications:** choosing forecast backends for archive.  
**Failure modes:** “selection” after peeking at test; huge grids without correction.  
**Robber Baron use case (PLANNED):** config-driven model zoo with mandatory nested time CV and baseline deltas.  
**Implementation status:** **PLANNED**.

---

## Related pages

- [`feature-selection.md`](06-machine-learning/feature-selection)  
- [`../07-financial-machine-learning/overfitting.md`](../07-financial-machine-learning/overfitting.md)  

---

*Select under time. Tax complexity. Remember how many you tried.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching model selection to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, model selection is decoration. With them, model selection becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce model selection as a competing hypothesis class.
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

1. **Forecast law** P_t from model selection (or ensemble)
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
