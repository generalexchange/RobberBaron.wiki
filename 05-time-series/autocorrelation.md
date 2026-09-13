# Autocorrelation

> **Status:** RESEARCH / PLANNED ACF diagnostics. Not implemented in-repo.
>
> Brand: **Robber Baron**. Companions: [`partial-autocorrelation.md`](05-time-series/partial-autocorrelation), [`stationarity.md`](05-time-series/stationarity), [`arma.md`](05-time-series/arma), [`garch.md`](05-time-series/garch).

---

## Simple View

**Autocorrelation** measures how a series co-moves with its own past at lag \(h\). Returns often show weak linear autocorrelation (markets are rough informationally efficient in the mean) while **squared or absolute returns** show strong autocorrelation—volatility clusters.

That split is one of Cont’s (2001) stylized facts and a reason GARCH exists.

> **IMPORTANT**
> “No ACF in returns” does not mean “no predictability.” Nonlinear, state-dependent, or cross-sectional predictability can remain. It does mean naive AR(1) on returns is often a weak baseline—still required.

---

## Practical View

### Plots that must appear

1. ACF of returns \(r_t\)  
2. ACF of \(r_t^2\) or \(|r_t|\)  
3. ACF of residuals after mean model  
4. ACF of standardized residuals after vol model  

### Ljung–Box / Portmanteau

Portmanteau tests on residual ACFs are classical checks—sensitive to lag choice and heteroskedasticity. Prefer also inspecting vol ACF.

### Feature engineering angle

Lagged returns, lagged vol proxies, and decaying kernels are explicit autocorrelation exploitation. Leakage rules still apply.

---

## Mathematical View

For weakly stationary \(\{X_t\}\):

\[
\rho(h)=\frac{\gamma(h)}{\gamma(0)}, \qquad \gamma(h)=\mathrm{Cov}(X_{t+h},X_t).
\]

Sample ACF \(\hat\rho(h)\) with Bartlett-type uncertainty bands under white-noise nulls (approximate \(\pm 1.96/\sqrt{n}\))—invalid under dependence of squares only, etc.

### MA(\(\infty\)) intuition

Wold representation: stationary process as causal linear filter of white noise (under conditions). ACF encodes that linear dependence structure.

### Long memory

Slow decay of \(\hat\rho(h)\) in \(|r_t|\) motivates FIGARCH / long-memory vol research—treat as RESEARCH options, not defaults.

---

## Financial applications

- Model identification (Box–Jenkins)  
- QC: unexpected ACF ⇒ bad adjustments or stale feeds  
- Baseline predictability audits  

---

## Failure modes

1. Interpreting within-sample ACF peaks after mining many series.  
2. Ignoring small-sample bias.  
3. Using return ACF alone to dismiss all forecasting efforts.  

---

## Robber Baron use case (PLANNED)

**Intent:** Auto-generated ACF panels for \(r\), \(|r|\), residuals; gate fitting of richer models on documented baseline ACF.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`partial-autocorrelation.md`](05-time-series/partial-autocorrelation)  
- [`garch.md`](05-time-series/garch)  
- [`momentum.md`](05-time-series/momentum)  

---

*Read the ACF of levels and of energy. They tell different stories.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching autocorrelation to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, autocorrelation is decoration. With them, autocorrelation becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce autocorrelation as a competing hypothesis class.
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

1. **Forecast law** P_t from autocorrelation (or ensemble)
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
