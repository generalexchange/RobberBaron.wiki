# Philosophy

> **Status:** RESEARCH. Binding intent for future implementation. Nothing here is “solved” by code that does not yet exist.
>
> Companion reads: [`what-is-robber-baron.md`](00-overview/what-is-robber-baron), [`research-methodology.md`](00-overview/research-methodology), [`current-state.md`](00-overview/current-state).

---

## Epigraph (Operational)

**Prediction is not proof.**  
**Backtest performance is not a guarantee.**  
**Model output is a hypothesis until validated.**  
**Computation does not eliminate uncertainty.**

These are not slogans for a slide deck. They are constraints on what Robber Baron is allowed to claim.

---

## Simple View

Markets punish stories that confuse *fitting* with *knowing*.

A model can:

- Fit the past tightly.
- Produce beautiful charts.
- Survive a careless walk-forward.
- Still fail when regimes shift, costs bite, or the information set was contaminated.

Robber Baron’s philosophy is therefore **epistemic humility with operational rigor**:

1. Treat every forecast as a claim that must earn trust.
2. Treat every strategy as a decision rule under uncertainty, not a destiny.
3. Treat every metric as conditional on data, costs, and protocol.
4. Prefer evidence pipelines over eloquence.

> **IMPORTANT**
> Speed of computation multiplies both insight and self-deception. Without validation discipline, a faster Monte Carlo is a faster way to believe a falsehood.

---

## Core Tenets

### 1. Prediction is not proof

A forecast \(\hat{P}_{t,h}\) asserts a distribution over future observables given \(\mathcal{I}_t\). Even a well-calibrated forecast does not *prove* a trading thesis. It constrains beliefs.

**Allowed language:** “Under model \(M\) and information set \(\mathcal{I}_t\), the predictive distribution implies …”  
**Disallowed language:** “The model proves the market will …”

### 2. Backtest performance is not a guarantee

A backtest is a **historical simulation under a protocol**. It answers: “What would this rule have done *under these assumptions* on *this sample*?”

It does not answer: “What will this rule do next year?”

Non-stationarity, selection bias, latency fiction, and cost underestimation are first-class threats.

> **WARNING**
> Optimizing a backtest until it looks good is not research. It is narrative construction with a Sharpe ratio attached.

### 3. Model output is a hypothesis until validated

Define stages of claim maturity (**PLANNED** process vocabulary):

| Stage | Meaning |
|-------|---------|
| Raw output | Model produced a tensor / distribution |
| Hypothesis | Output framed as a falsifiable claim |
| Provisionally validated | Survived pre-registered checks on holdout / walk-forward |
| Rejected | Failed integrity, baseline, or economic significance tests |
| Accepted for further study | Strong enough to archive and stress; still not a promise |

Validation is not a rubber stamp. It is a **filter**.

### 4. Computation does not eliminate uncertainty

Monte Carlo reduces *approximation error* of functionals under a *specified* measure. It does not reduce *model uncertainty*, *data uncertainty*, or *regime uncertainty* unless those are explicitly modeled and stress-tested.

\[
\underbrace{\text{Total uncertainty}}_{\text{what can hurt you}}
\;=\;
\underbrace{\text{Aleatoric}}_{\text{noise in } Y}
\;+\;
\underbrace{\text{Epistemic}}_{\text{uncertainty in } M}
\;+\;
\underbrace{\text{Protocol / ops}}_{\text{costs, latency, bugs}}
\;+\;
\underbrace{\text{World change}}_{\text{non-stationarity}}
\]

Sampling more paths does not shrink the last three terms by magic.

---

## Practical View — The Evidence Pipeline

Evidence is produced in stages. Skipping stages produces cargo-cult quant.

```mermaid
flowchart TB
  H[Hypothesis]
  D[Data contract + information set]
  E[Experiment design]
  B[Baselines]
  R[Run: train / forecast / simulate]
  V[Validation battery]
  A[Artifact archive]
  J[Judgment: accept / reject / revise]

  H --> D --> E --> B --> R --> V --> A --> J
  J -->|revise| H
  V -->|integrity failure| J
```

### What counts as evidence

| Evidence type | Example | Weak substitute (reject) |
|---------------|---------|--------------------------|
| Protocol-bound backtest | Pre-declared costs, lags, universe | Chart with unspecified fills |
| Holdout / walk-forward | Time-respecting splits | Random shuffle of time series |
| Baseline comparison | vs naive, vs prior model | “Looks good in isolation” |
| Calibration / reliability | PIT histograms, interval coverage | Only RMSE on train |
| Stress / scenario | Macro / liquidity / vol shocks | Single sunny path |
| Ablation | Feature / cost / horizon sensitivity | One heroic configuration |
| Reproducibility bundle | code+data+model+config+seed+env | “It worked on my laptop” |

> **RESEARCH NOTE**
> A result without an archive is a rumor. A rumor with a GPU is still a rumor.

---

## Research Integrity

Integrity is not etiquette. It is the difference between a research engine and a content generator.

### Non-negotiables (intended policy)

1. **No silent peeking.** Features and labels must respect \(\mathcal{I}_t\).
2. **No silent selection.** If you tried 200 configs, the report must not pretend you tried one.
3. **No silent costs.** Transaction costs, spreads, borrow, and slippage assumptions are part of the claim.
4. **No silent baselines.** Outperformance without a baseline is incomplete.
5. **No silent seeds.** Stochastic pipelines without seeds are not research results.
6. **No silent data edits.** Corporate actions, filters, and survivorship rules are documented.

> **IMPLEMENTATION NOTE**
> When code exists, integrity should be enforced by tooling (leakage tests, config hashing, experiment manifests)—not by hope. Today: **PLANNED**.

### Leakage as moral hazard

Leakage is not a minor bug. It is a **false discovery factory**.

Examples (conceptual):

- Normalizing features with full-sample mean/variance including the future.
- Using same-day close to “predict” same-day close with unrealistic availability.
- Label construction that embeds future corporate-action timing incorrectly.
- Hyperparameter search on the final test window.

See [`terminology.md`](00-overview/terminology) for the canonical definition of **leakage**.

---

## Mathematical View — Hypotheses, Risk, and Validation

### Hypotheses as objects

A research hypothesis \(H\) is a tuple:

\[
H = \big( \mathcal{U},\; M,\; \pi,\; \mathcal{C},\; \mathcal{V},\; \mathcal{P} \big)
\]

| Symbol | Meaning |
|--------|---------|
| \(\mathcal{U}\) | Universe / market scope |
| \(M\) | Model class and training protocol |
| \(\pi\) | Strategy / decision rule |
| \(\mathcal{C}\) | Cost and constraint model |
| \(\mathcal{V}\) | Validation protocol |
| \(\mathcal{P}\) | Provenance (data versions, code hash, seeds, env) |

A “result” is not a number. It is \(H\) plus measured outcomes under \(\mathcal{V}\).

### Performance is a functional of a path measure

Let \(\mathbb{Q}\) be the *evaluation* measure (historical empirical measure, stress measure, or model-implied measure). Strategy \(\pi\) induces wealth or P&L process \(W^{\pi}\). A metric \(\mu\) is:

\[
\mu(\pi; \mathbb{Q}, \mathcal{C}) = \mathbb{E}_{\mathbb{Q}}\!\left[ \phi(W^{\pi}; \mathcal{C}) \right]
\]

for some functional \(\phi\) (Sharpe-like ratios, drawdown penalties, utility, constraint violations, …).

**Claim:** reporting \(\mu\) without specifying \((\mathbb{Q}, \mathcal{C}, \mathcal{V})\) is incomplete.

### Multiple testing

If a search explores configurations \(\theta_1,\ldots,\theta_m\) and reports only \(\theta^\star = \arg\max_j \mu_j\), the naive \(p\)-value or naive Sharpe is biased upward.

Deflate, pre-register, or hold out a final untouched vault. Philosophy first; formulas later in methodology docs.

\[
\mathbb{E}[\mu(\theta^\star)] \;\ge\; \mathbb{E}[\mu(\theta_{\text{true best in population}})]
\quad \text{under selection—beware.}
\]

More precisely: the *reported* in-sample optimum is a biased estimator of out-of-sample performance.

### Calibration vs profitability

A model can be calibrated and still not monetizable after costs. A strategy can be profitable in a sample and still be miscalibrated as a probabilistic claim.

Robber Baron must track **both**:

- Probabilistic quality of forecasts (calibration, sharpness, proper scoring).
- Economic quality of decisions (after costs, under constraints).

Conflating them produces confused systems: either “good Brier score, ruined P&L” ignored, or “lucky P&L, broken probabilities” shipped.

---

## Uncertainty: What We Can Shrink vs What We Must Carry

| Uncertainty source | Can computation help? | How |
|--------------------|----------------------|-----|
| Monte Carlo error | Yes | More paths, better estimators, variance reduction |
| Parameter uncertainty | Partially | Bayesian / ensemble methods, sensitivity |
| Model misspecification | Partially | Model comparison, stress, diagnostics—not denial |
| Data errors | Partially | QA, reconciliations, anomaly filters |
| Non-stationarity | Limited | Regime awareness, continual validation, humility |
| Adversarial market response | Limited | Capacity assumptions, impact models—still incomplete |

> **IMPORTANT**
> The job is not to annihilate uncertainty. The job is to **represent it**, **propagate it**, and **make decisions that remain coherent under it**.

---

## Failure Modes This Philosophy Rejects

```mermaid
mindmap
  root((Rejected failure modes))
    Backtest theater
      Unspecified fills
      Ignored costs
      Best seed only
    Leakage culture
      Future stats in features
      Test peeking
    Point-forecast worship
      Single number as truth
      No intervals
    Metric shopping
      Many metrics one story
      Hide failures
    Ecosystem confusion
      Rebuild Floppydisk inside RB
      Ship UI instead of research artifacts
```

---

## Alignment with the Tagline

**OBSERVE. LEARN. SIMULATE. EVALUATE.**

| Verb | Philosophical duty |
|------|--------------------|
| OBSERVE | Respect the information set; document what was knowable when |
| LEARN | Fit under constraints; prefer falsifiable model claims |
| SIMULATE | Propagate uncertainty; do not collapse it early |
| EVALUATE | Validate against baselines and economics; archive honestly |

Evaluation closes the loop. Without it, the first three verbs are hobbies.

---

## Implications for Future Code (PLANNED)

When implementation begins, philosophy should appear as mechanism:

| Principle | Mechanism (intent) |
|-----------|--------------------|
| Prediction ≠ proof | Forecast objects carry validation status fields |
| Backtest ≠ guarantee | Reports require protocol blocks (costs, lags, splits) |
| Output ≠ truth | Hypothesis lifecycle states in experiment store |
| Compute ≠ certainty | Ensemble and stress mandatory for strategy claims |
| Integrity | Automated leakage tests; hashed manifests |

Until then, treat this document as the **constitution**, not the **codebase**.

---

## Closing Discipline

Ask of every impressive chart:

1. What was the information set at decision time?
2. What was the baseline?
3. What were the costs and constraints?
4. What was searched and not reported?
5. Can another person reproduce the artifact from provenance alone?
6. What would falsify this claim?

If answers are vague, the result is not ready—no matter how large the compute bill.
