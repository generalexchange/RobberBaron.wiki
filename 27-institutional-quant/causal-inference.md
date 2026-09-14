# Causal Inference in Quantitative Finance

> **Attribution:** Academic models; Robber Baron research implementations  
> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`../07-financial-machine-learning/causality-vs-prediction.md`](07-financial-machine-learning/causality-vs-prediction), [`gordon-ritter.md`](gordon-ritter), [`temporal-correctness.md`](temporal-correctness)

---

## Executive Summary

**Causal inference** asks what happens under **interventions** (policy change, rate hike, earnings shock)—distinct from **prediction** of observational outcomes. In quant finance, confusing the two causes **false alphas**, **leakage**, and **unstable strategies**. Robber Baron treats causality as a **research discipline**, not a marketing label.

> **IMPORTANT**  
> Most market ML models are **predictive**, not **causal**. Claims of causal alpha require explicit identification assumptions and validation.

---

## Why It Matters

| Question type | Example | Tooling |
|---------------|---------|---------|
| Predictive | Will vol rise tomorrow? | ML, time series |
| Causal | If Fed hikes 25bp, what happens to sector spreads? | SCM, DiD, IV |
| Counterfactual | What if we had traded with lower costs? | Simulation |

Robber Baron ADR-008: ML as forecast, not oracle ([`../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`](01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle)).

---

## Historical Context

| Field | Finance adoption |
|-------|------------------|
| Rubin potential outcomes | Event studies, policy shocks |
| Pearl DAGs | Confounding in factor research |
| DiD / synthetic control | Regulatory changes |
| IV | Demand shocks, index rebalancing |

**RESEARCH NOTE:** Causal finance literature is growing but **identification is hard**—markets react fast.

---

## Mathematical Foundation

### Potential outcomes

For unit \(i\), treatments \(T \in \{0,1\}\):

$$
Y_i(1), Y_i(0), \quad \tau_i = Y_i(1) - Y_i(0)
$$

**Fundamental problem:** only one outcome observed.

### Average treatment effect (ATE)

$$
\mathrm{ATE} = \mathbb{E}[Y(1) - Y(0)]
$$

Identifiable under **unconfoundedness** \((Y(0),Y(1)) \perp T \mid X\) and overlap.

### Difference-in-differences

$$
\hat{\tau}_{\mathrm{DiD}} = (\bar{Y}_{\mathrm{treat,post}} - \bar{Y}_{\mathrm{treat,pre}}) - (\bar{Y}_{\mathrm{ctrl,post}} - \bar{Y}_{\mathrm{ctrl,pre}})
$$

Requires **parallel trends** assumption.

### Instrumental variables

For instrument \(Z\) affecting \(T\) only through exclusion:

$$
\mathbb{E}[Y \mid \mathrm{do}(T)] \text{ identified via } \frac{\mathrm{Cov}(Y,Z)}{\mathrm{Cov}(T,Z)}
$$

(under linear IV sketch).

### Structural causal models (DAG)

$$
X \to T \to Y, \quad X \to Y
$$

Adjust for confounders \(X\); **do-calculus** for intervention queries.

---

## Variable Definitions

| Term | Meaning |
|------|---------|
| \(T\) | Treatment / intervention |
| \(Y\) | Outcome (return, spread, vol) |
| \(X\) | Confounders / controls |
| \(\tau\) | Treatment effect |
| \(Z\) | Instrument |

---

## Assumptions

1. **Stable unit treatment value (SUTVA)** — no interference.
2. **Unconfoundedness** — all confounders measured (strong).
3. **Overlap** — positive propensity for all \(X\).
4. **Market efficiency** — treatments may be **anticipated**, breaking naive DiD.

---

## Intuition

```mermaid
flowchart TB
  OBS[Observational data] --> PRED[Prediction model]
  OBS --> CAUSAL[Causal design]
  PRED -->|correlation| ALPHA?[Spurious alpha?]
  CAUSAL -->|assumptions| TAU[Estimated tau]
  TAU --> SIM[Scenario engine PLANNED]
```

**Prediction** exploits correlations; **causation** requires **design** or **strong assumptions**.

---

## Numerical Implementation

> **PLANNED**

| Method | Robber Baron use |
|--------|------------------|
| Event study | Abnormal returns around events (PIT) |
| DiD | Policy/regulatory panels |
| Propensity weighting | Observational strategy attribution |
| DAG registry | Document confounders per research artifact |

Integrate with [`temporal-correctness.md`](temporal-correctness) — **event time ≠ availability time**.

---

## Calibration

- Placebo tests (fake event dates)
- Pre-trend checks for DiD
- Sensitivity to unobserved confounding (Rosenbaum bounds, **RESEARCH**)

---

## Data Requirements

- **Event timestamps** with source provenance
- **Macro series** PIT
- **Instrument definitions** for IV designs
- Floppydisk context layer (**EXTERNAL**)

---

## Example (ILLUSTRATIVE / SYNTHETIC)

Synthetic index addition event:

- Treatment: stocks added to index.
- Outcome: 5-day abnormal return.
- DiD vs matched controls.

Report **confidence interval** on \(\hat{\tau}\), not cherry-picked winners.

**Synthetic** — methodology illustration only.

---

## Applications

- Macro scenario attribution
- Regulatory impact studies
- Execution policy evaluation (simulation)
- Feature **leakage audit** ([`../07-financial-machine-learning/`](07-financial-machine-learning/))

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Event library | Versioned corporate/macro events |
| Causal notebooks | Explicit assumption blocks |
| Forecast vs causal | Separate pipelines (ADR-008) |
| Validation | Placebo + OOS event windows |

Link [`../16-research/experiment-design.md`](16-research/experiment-design).

---

## Floppydisk Inputs

- News/filings with **availability timestamps**
- Corporate action calendar
- Macro release schedules (actual vs expected)

---

## Validation

| Test | Pass criterion |
|------|----------------|
| Placebo events | No significant fake \(\tau\) |
| Pre-trends | Parallel in DiD window |
| PIT audit | No future info in \(X\) |
| Replication | Same spec → same \(\hat{\tau}\) |

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Anticipation | Price moves before event |
| Confounding | Omitted macro variables |
| Bad controls | Post-treatment variables |
| Sparse events | Wide CIs, overinterpretation |

---

## Model Risk

- **Causal claims** without identification → **policy error**.
- **Overfitting events** — multiple testing on rare shocks.
- **Simpson's paradox** in aggregated returns.

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Causal event engine | **PLANNED** / **RESEARCH** |
| Auto-causal alpha claims | **FORBIDDEN** (anti-goal) |

---

## Related Models

| Topic | Link |
|-------|------|
| Causality vs prediction | [`../07-financial-machine-learning/causality-vs-prediction.md`](07-financial-machine-learning/causality-vs-prediction) |
| Gordon Ritter ML/RL | [`gordon-ritter.md`](gordon-ritter) |
| Lookahead bias | [`../14-backtesting/lookahead-bias.md`](14-backtesting/lookahead-bias) |

---

## References

- Pearl, J. *Causality*.
- Angrist & Pischke — *Mostly Harmless Econometrics*.
- Robber Baron: [`../07-financial-machine-learning/causality-vs-prediction.md`](07-financial-machine-learning/causality-vs-prediction)
