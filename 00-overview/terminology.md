# Terminology — Canonical Vocabulary

> **Status:** RESEARCH. These definitions are normative for Robber Baron documentation and future code.
>
> **Brand:** Prose uses **Robber Baron** (two words). Identifiers may use `RobberBaron` / `robber_baron`. Never “Robert Baron.”
>
> If two docs disagree on a term, **this file wins** unless [`current-state.md`](00-overview/current-state) says a capability does not exist yet (status labels always win over aspirational tone).

---

## How to Use This Glossary

- Prefer these words in design docs, experiment reports, and API sketches.
- Do not invent synonyms that blur boundaries (especially **signal** vs **strategy**, **forecast** vs **prediction** as casual speech).
- Tag system names correctly: Floppydisk and General.exchange are **EXTERNAL**.

---

## Simple View — Pocket Definitions

| Term | One-line meaning |
|------|------------------|
| **Market state** | What is knowable about the market at time \(t\) under a data contract |
| **Feature** | A derived representation used as model input |
| **Model** | A mapping from features (and structure) to predictive objects |
| **Forecast** | A probabilistic claim about a future target given \(\mathcal{I}_t\) |
| **Signal** | A compressed actionable hint derived from forecasts/state—not a full strategy |
| **Strategy** | A decision rule mapping information to positions / structures over time |
| **Simulation** | Generation of paths or scenarios under a specified measure and protocol |
| **Monte Carlo** | Simulation via random sampling to estimate functionals |
| **Validation** | Protocol that tests whether a claim survives holdout, baselines, integrity |
| **Regime** | A persistent mode of market behavior (often latent) |
| **Leakage** | Illegal use of information not in \(\mathcal{I}_t\) when forming decisions at \(t\) |
| **Research result** | Archived, reproducible claim bundle—not a vibe |

---

## Practical View — Detailed Entries

### Information set \(\mathcal{I}_t\)

All data that a rule is **allowed** to use at decision time \(t\), including publication lags and availability constraints.

> **IMPORTANT**
> If a field would not have been available in live conditions at \(t\), it is not in \(\mathcal{I}_t\). Backtests that ignore this are fiction.

### Market state

A structured snapshot (or window) describing markets under a schema: prices, volumes, surfaces, reference data, quality flags, as provided by upstream contracts (**EXTERNAL:** Floppydisk, when integrated).

**Not:** a narrative thesis. **Not:** a forecast.

### Context

Non-price intelligence joined to market state—documents, events, retrieved passages, structured metadata (RAG/CAG-style). Upstream responsibility: Floppydisk (**EXTERNAL**).

### Feature

A measurable transform \(x_t = f(\mathcal{I}_t)\). Features must be computable from \(\mathcal{I}_t\) alone.

**Feature set:** versioned collection of feature definitions and parameters.

**Feature store (PLANNED):** infrastructure for computing/serving features—does not exist in-repo yet.

### Label / target

The future quantity \(Y_{t+h}\) a model aims to predict. Label construction is part of the research contract and a common leakage site.

### Model

An object \(M_\theta\) that maps features (and possibly exogenous structure) to a predictive object. Includes parametric, nonparametric, ML, and hybrid forms.

**Model class:** family of models under a shared inductive bias.  
**Model instance:** trained parameters + training protocol + feature set id.

> **WARNING**
> Do not call a spreadsheet heuristic a “model” in reports unless you specify it as a baseline model with a protocol. Precision beats prestige.

### Forecast

A **probabilistic** (or explicitly structured uncertain) statement:

\[
\hat{P}_{t,h}(Y_{t+h} \mid \mathcal{I}_t).
\]

Point forecasts are summaries of forecasts, not a separate ontology that escapes uncertainty.

**Forecast horizon \(h\):** time between information time and target realization time (in the target’s clock).

**Forecast object (PLANNED artifact):** distribution / quantiles / scenarios + provenance + validation status.

### Prediction (usage note)

In casual speech, “prediction” ≈ forecast. In Robber Baron docs, prefer **forecast** when you mean the probabilistic research object. Reserve “prediction” for informal prose or for single-sample draws when clearly marked.

### Signal

A low-dimensional transformation of forecasts and/or state intended to summarize a stance, e.g. directional bias, relative value score, vol regime flag.

**Signals are not strategies.** A signal does not fully specify sizing, instruments, hedges, or constraints.

| Signal | Strategy |
|--------|----------|
| “Bias: long vol” | “Buy 30Δ straddle, delta-hedge daily, cap vega, exit rules …” |
| Score \(s_t \in [-1,1]\) | Mapping \(s_t \to\) positions with risk limits |

### Trading bias

A human- and machine-readable stance (directional, relative, volatility, etc.) with uncertainty qualifiers—often an intermediate product toward General.exchange (**EXTERNAL**).

### Thesis / market thesis

A structured argument combining quantitative backbone (forecasts, regimes, risks) with interpretable narrative. Downstream packaging may live in General.exchange; the quantitative backbone should be Robber Baron’s concern (**PLANNED**).

### Strategy

A decision rule \(\pi\) mapping information to actions over time:

\[
a_t = \pi(\mathcal{I}_t; \theta_\pi).
\]

Actions may include cash equities, futures, options structures, hedges, or “do nothing.” Strategies must declare costs/constraints to be evaluable.

**Options strategy:** strategy whose primary instruments are options (spreads, flies, risk reversals, etc.).

### Position / exposure

Holdings or risk exposures implied by strategy actions. Distinct from signals.

### Simulation

Any protocol that generates one or more paths \(\{\omega^{(k)}\}\) of market variables and/or P&L under stated dynamics, shocks, and constraints.

### Monte Carlo

Simulation that uses randomness to approximate expectations:

\[
\mathbb{E}[\rho(X)] \approx \frac{1}{K}\sum_{k=1}^{K} \rho(X^{(k)}).
\]

**Not synonymous with** “any backtest.” Historical playback is simulation; it is Monte Carlo only if sampling is essential to the estimator.

### Scenario

A specified path or shock set (historical replay, hypothetical stress, or model-drawn path) used for evaluation. Scenarios may be non-random (expert stress) or random (MC draws).

### Backtest

Historical simulation of a strategy under a protocol on past data. A backtest is evidence *about the past under assumptions*, not a guarantee.

### Validation

The battery of checks that decide claim maturity: holdout evaluation, walk-forward, leakage tests, baseline comparisons, calibration diagnostics, economic significance after costs, reproducibility.

**Validated** is a status, not a vibe. See [`philosophy.md`](00-overview/philosophy).

### Baseline

A simple, transparent alternative (e.g. naive forecast, buy-and-hold, prior model) against which improvements are measured. Required for serious claims.

### Regime

A persistent statistical or economic mode (e.g. high-vol, risk-on/off, liquidity drought). Regimes may be observed proxies or latent states.

**Regime label:** assigned tag at \(t\).  
**Regime model:** model of transitions / emissions.

### Non-stationarity

The property that the data-generating process changes over time. Central reason backtests fail to extrapolate.

### Leakage

Use of information not contained in \(\mathcal{I}_t\) when constructing features, labels, training procedures, or evaluation that is supposed to represent decisions at \(t\).

> **WARNING**
> Leakage produces false edge. Treat suspected leakage as a **stop-the-line** defect, not a cosmetic issue.

### Look-ahead bias

A common leakage pattern: using future data as if it were present.

### Survivorship bias

Evaluating on a universe that omits names that disappeared, without modeling that omission.

### Overfitting / selection bias

Fitting noise or selecting the best of many trials without adjusting claims.

### Calibration

Agreement between forecasted probabilities and observed frequencies (for probabilistic forecasts). Distinct from P&L.

### Sharpness

Concentration of the forecast distribution (tightness). Sharp but miscalibrated forecasts are dangerous.

### Proper scoring rule

A scoring rule that incentivizes honest probabilistic forecasts (e.g. log score, CRPS). Preferred for forecast evaluation.

### Risk

Distributional consequences of strategy P&L and constraints under an evaluation measure: drawdowns, tail losses, limit breaches, concentration, liquidity proxies.

**Risk metric:** a functional of the P&L/exposure ensemble.

### Research result

The archived bundle that makes a claim reproducible and reviewable:

**code + data references + model + config + seed + environment + metrics + protocol.**

See [`research-methodology.md`](00-overview/research-methodology).

### Provenance

Metadata tracing how an artifact was produced (versions, hashes, timestamps, upstream dataset ids).

### Floppydisk

**EXTERNAL** sibling product: market data and contextual intelligence upstream of Robber Baron.

### General.exchange

**EXTERNAL** sibling product: downstream consumer of theses, biases, strategies, risk views, and signals.

### Robber Baron

This product / repository’s intended quantitative engine: ML + Monte Carlo research transforming upstream data/context into validated research outputs. **Almost nothing IMPLEMENTED yet**—see [`current-state.md`](00-overview/current-state).

### GS Quant (reference only)

An external quantitative developer library sometimes cited as an **architectural reference** for typed instruments, risk, and analytics patterns. **No affiliation** with Goldman Sachs is claimed. **Not a dependency** of this repository today.

---

## Mathematical View — Symbol Table

| Symbol | Meaning |
|--------|---------|
| \(t\) | Decision / information time |
| \(h\) | Forecast horizon |
| \(\mathcal{I}_t\) | Information set at \(t\) |
| \(x_t\) | Feature vector |
| \(Y_{t+h}\) | Target random variable |
| \(M_\theta\) | Model with parameters \(\theta\) |
| \(\hat{P}_{t,h}\) | Forecast distribution |
| \(s_t\) | Signal |
| \(\pi\) | Strategy |
| \(a_t\) | Action |
| \(\mathcal{C}\) | Cost / constraint model |
| \(\mathbb{Q}\) | Evaluation measure |
| \(\omega^{(k)}\) | \(k\)-th simulated path |
| \(K\) | Number of Monte Carlo paths |
| \(\mu\) | Performance / risk functional |

### Forecast vs signal vs strategy (formal)

\[
\begin{aligned}
\hat{P}_{t,h} &= M_\theta(x_t), \\
s_t &= g(\hat{P}_{t,h}, x_t), \\
a_t &= \pi(s_t, x_t; \theta_\pi)
\quad\text{or}\quad
a_t = \pi(\hat{P}_{t,h}, x_t; \theta_\pi).
\end{aligned}
\]

Collapsing these three into one overloaded “signal” in code or docs is an antipattern.

### Leakage predicate

Let \(L_t\) be any random variable used in computing \(a_t\) or in training that affects \(a_t\). Leakage occurs if \(L_t\) is not measurable w.r.t. \(\mathcal{I}_t\) under the live availability sigma-algebra.

---

## Status Labels (Meta-Terminology)

Used across overview docs:

| Label | Meaning |
|-------|---------|
| **IMPLEMENTED** | Exists as working in-repo capability |
| **PARTIAL** | Started but incomplete |
| **EXPERIMENTAL** | Prototype only |
| **PLANNED** | Intended architecture / feature |
| **EXTERNAL** | Sibling system not in this repo |
| **RESEARCH** | Conceptual / methodological content |

---

## Naming Hygiene Checklist

When writing a new doc or module name:

- [ ] Did you say **Robber Baron** (two words) in prose?
- [ ] Did you avoid claiming Floppydisk/General.exchange code lives here?
- [ ] Did you keep **forecast / signal / strategy** distinct?
- [ ] Did you mark leakage-sensitive steps explicitly?
- [ ] Did you avoid fake APIs and fake metrics?
- [ ] Did you use status labels when describing capabilities?

If any box fails, fix language before merging documentation.
