# Research Methodology

> **Status:** RESEARCH process specification / PLANNED operationalization. No experiment runner exists in this repository yet—see [`current-state.md`](00-overview/current-state).
>
> Companions: [`philosophy.md`](00-overview/philosophy), [`terminology.md`](00-overview/terminology), [`system-map.md`](00-overview/system-map).

---

## Purpose

This document defines how Robber Baron research **should** be conducted when software exists: from hypothesis to archived research result. It is written so that future code, configs, and CI can enforce the process—not so that we pretend the process already runs.

**Tagline alignment:** OBSERVE → LEARN → SIMULATE → EVALUATE maps onto methodology stages below.

---

## Simple View — The Workflow

```mermaid
flowchart LR
  A[1. Question] --> B[2. Hypothesis]
  B --> C[3. Design]
  C --> D[4. Baselines]
  D --> E[5. Execute]
  E --> F[6. Validate]
  F --> G[7. Archive]
  G --> H[8. Decide]
  H -->|revise| B
```

| Step | Output |
|------|--------|
| Question | Decision-relevant uncertainty stated in plain language |
| Hypothesis | Falsifiable \(H\) with scope and predicted improvement |
| Design | Protocol: data, splits, metrics, budget, stop rules |
| Baselines | At least one transparent alternative |
| Execute | Seeded run producing forecasts / sims / strategy paths |
| Validate | Integrity + statistical + economic battery |
| Archive | Reproducibility bundle |
| Decide | Accept / reject / park / revise |

> **IMPORTANT**
> “Execute” without “Design” and “Baselines” is tinkering. Tinkering can inspire hypotheses; it does not produce research results.

---

## Practical View — End-to-End Workflow

### 1. Hypothesis development

Write the hypothesis before large search begins.

**Template fields (intent):**

| Field | Prompt |
|-------|--------|
| Economic intuition | Why might this exist in the market? |
| Target \(Y_{t+h}\) | Exact definition, clock, corporate-action handling |
| Horizon \(h\) | Single or multi-horizon? |
| Universe \(\mathcal{U}\) | Inclusion/exclusion rules |
| Features \(\phi\) | Family and forbidden leak patterns |
| Model class | What inductive bias? |
| Strategy link | How forecasts become actions (if claiming P&L) |
| Costs \(\mathcal{C}\) | Spreads, fees, borrow, impact assumptions |
| Falsifier | What result would kill \(H\)? |
| Non-goals | What you are *not* claiming |

> **RESEARCH NOTE**
> If you cannot write a falsifier, you do not have a hypothesis. You have a mood.

### 2. Experiment design

Design is a protocol, not a vibe.

**Minimum protocol checklist:**

- [ ] Dataset version / snapshot id (when data layer exists)
- [ ] Information-set rules (lags, availability)
- [ ] Train / validation / test policy (time-respecting)
- [ ] Walk-forward scheme (if used): window sizes, step, purging/embargo
- [ ] Metrics primary vs secondary (pre-declared)
- [ ] Compute budget and max trials
- [ ] Seed policy
- [ ] Failure handling (what if data missing?)
- [ ] Export eligibility rules

```mermaid
gantt
  title Example walk-forward sketch (illustrative only)
  dateFormat  YYYY-MM-DD
  axisFormat  %Y
  section Fold1
  Train           :a1, 2018-01-01, 2020-12-31
  Test            :a2, 2021-01-01, 2021-06-30
  section Fold2
  Train           :b1, 2018-01-01, 2021-06-30
  Test            :b2, 2021-07-01, 2021-12-31
  section Fold3
  Train           :c1, 2018-01-01, 2021-12-31
  Test            :c2, 2022-01-01, 2022-06-30
```

> **WARNING**
> The Gantt above is **pedagogical**, not a claim about available data in this repo (there is none).

### 3. Baselines

Every serious claim needs baselines.

| Claim type | Example baselines |
|------------|-------------------|
| Forecast | Historical mean, persistence, previous registered model |
| Classification of regime | Majority class, simple vol threshold |
| Strategy | Flat, buy-and-hold (if comparable), prior strategy version |
| Options structure | Delta-hedged variance swap proxy / simple straddle rule (as appropriate) |

Report **delta vs baseline**, not only absolute metrics.

### 4. Execution discipline

When runners exist (**PLANNED**):

1. Materialize config to immutable blob / hash.
2. Record code commit / dirty flag.
3. Record environment (language versions, key library versions, CPU/GPU notes).
4. Set seeds explicitly.
5. Write intermediate artifacts with provenance.
6. Refuse to mark status `validated` from the training job alone.

### 5. Validation battery

Validation is layered:

| Layer | Questions |
|-------|-----------|
| Integrity | Leakage tests? Time travel? Universe honesty? |
| Statistical | Proper scores, calibration, error vs baseline |
| Stability | Sensitivity to seed, window, small hyperparams |
| Economic | After-cost P&L functionals, constraints, capacity caveats |
| Stress | Scenario / shock sets |
| Process | Was the test vault untouched during search? |

**Order matters:** integrity failures abort the rest. Do not advertise a Sharpe from a leaky pipeline.

### 6. Archival and decision

Decisions should be explicit enums, e.g.:

- `reject_integrity`
- `reject_baseline`
- `reject_economic`
- `park_interesting`
- `accept_for_study`
- `register_model` / `register_strategy` (**PLANNED** gates)

---

## The Reproducibility Equation

A research result \(R\) is admissible only if:

\[
\boxed{
R \;=\; \mathsf{Replay}(\mathsf{code},\; \mathsf{data},\; \mathsf{model},\; \mathsf{config},\; \mathsf{seed},\; \mathsf{env})
}
\]

More pedantically, equality is up to accepted tolerances \(\varepsilon\):

\[
\|\, \mathsf{Replay}(\ldots) - R_{\text{reported}} \,\| \;\le\; \varepsilon
\]

for metrics declared in the protocol.

| Component | Role | Failure if omitted |
|-----------|------|---------------------|
| **code** | Transforms and engines | “Works on my machine” folklore |
| **data** | Inputs with versions | Silent revision changes history |
| **model** | Architecture + parameters / checkpoints | Irreproducible inference |
| **config** | Horizons, costs, splits, hyperparameters | Hidden knobs |
| **seed** | RNG control | Stochastic theater |
| **env** | Runtime/library stack | Bit-level and sometimes logic drift |

```mermaid
flowchart TB
  subgraph Inputs
    C[code]
    D[data]
    M[model]
    G[config]
    S[seed]
    E[env]
  end
  P[Replay / runner — PLANNED]
  R[Research result]

  C --> P
  D --> P
  M --> P
  G --> P
  S --> P
  E --> P
  P --> R
```

> **IMPLEMENTATION NOTE**
> Future tooling should compute a **manifest hash** over these components and embed it in every exported artifact. Today: document the equation; do not invent a fake manifest API.

### Soft vs hard reproducibility

| Level | Meaning |
|-------|---------|
| Hard | Bitwise or near-bitwise metric match under sealed env |
| Practical | Metric match within \(\varepsilon\) under recorded env + seeds |
| Narrative | Someone could roughly reimplement from a blog post |

Robber Baron aims at **practical**, aspiring to **hard** where feasible. Narrative-only is insufficient for registered artifacts.

---

## Mathematical View — Design Objects

### Hypothesis tuple

\[
H = (\mathcal{U},\, Y,\, h,\, \phi,\, \mathcal{M},\, \pi,\, \mathcal{C},\, \mathcal{V},\, F)
\]

where \(F\) is the falsifier predicate and \(\mathcal{M}\) the model class.

### Split as a filtration-respecting partition

Let times \(t_1 < \cdots < t_N\). A valid split does not train on events occurring after test information times, modulo declared embargo:

\[
\max\{\text{train times}\} + \delta_{\text{embargo}} \;<\; \min\{\text{test decision times}\}.
\]

### Selection-aware reporting

If \(m\) configurations are tried, report \(m\) (or the search budget) alongside the winner. Optional deflation / FDR control can be layered later; honesty about \(m\) is the minimum.

### Evaluation functionals

For forecasts, prefer proper scoring rules \(S(\hat{P}, y)\).  
For strategies, evaluate \(\mu(\pi; \mathbb{Q}, \mathcal{C})\) under multiple \(\mathbb{Q}\) (historical folds, stress measures, model-implied measures).

---

## Experiment Design Patterns

### Pattern A — Forecast-only study

**Goal:** Improve predictive distributions.  
**Primary metrics:** CRPS / log score / calibration diagnostics.  
**Secondary:** Downstream utility *proxy* (optional, clearly labeled).  
**Does not claim:** Live tradable edge.

### Pattern B — Strategy study bound to a fixed forecast model

**Goal:** Decision rule quality given frozen forecasts.  
**Primary metrics:** After-cost economic functionals + risk constraints.  
**Requires:** Cost model \(\mathcal{C}\), execution assumptions stated as assumptions.

### Pattern C — Joint model+strategy search

**Highest multiple-testing risk.**  
**Requires:** Nested validation or final vault; strict budget; explicit \(m\).

> **WARNING**
> Pattern C without a vault is how teams manufacture imaginary alpha.

### Pattern D — Stress-first risk study

**Goal:** Understand tail and constraint behavior under shocks.  
**Primary metrics:** Breach frequencies, drawdown distributions, liquidity proxies.  
**May use:** Coarse forecasts; still needs honest \(\mathcal{I}_t\).

---

## Baselines — Deeper Guidance

Good baselines are:

1. **Cheap to run**
2. **Hard to accuse of magic**
3. **Aligned with the claim** (forecast baseline for forecast claims)

Bad baselines:

- An intentionally crippled strawman
- An undocumented vendor signal
- Last week’s best unpublished seed

Delta reporting template:

\[
\Delta \mu = \mu(H) - \mu(H_0)
\]

with uncertainty across folds/seeds reported, not only a point \(\Delta\).

---

## Leakage Control Methodology

### Process controls

| Control | Intent |
|---------|--------|
| Embargo / purge | Separate train labels from test features across horizons |
| Availability clocks | Join data as-of publish time, not event time alone |
| Feature unit tests | Assert dependence only on \(\mathcal{I}_t\) for sampled \(t\) |
| Pipeline DAG review | No edge from future nodes to past decisions |
| Blind vault | Final test untouched until protocol freeze |

### Red-team questions

1. Could a feature be computed at 09:31 using 16:00 information?
2. Did normalization peek at the full sample?
3. Did ticker filters use end-of-study market caps?
4. Did label horizon overlap the next train fold without purge?
5. Did charting code silently drop losers?

If any answer is “maybe,” stop and instrument a test.

---

## Checklist — Pre-Registration (Lightweight)

Use before large runs:

- [ ] Hypothesis template completed
- [ ] Falsifier written
- [ ] Primary metric declared
- [ ] Baselines declared
- [ ] Split / walk-forward declared
- [ ] Cost model declared (if P&L claim)
- [ ] Max trials / budget declared
- [ ] Seed policy declared
- [ ] Vault policy declared
- [ ] Status labels understood (no claiming IMPLEMENTED tools you lack)

## Checklist — Before Calling Something a Research Result

- [ ] Reproducibility equation components recorded
- [ ] Integrity layer passed
- [ ] Baseline comparison present
- [ ] Uncertainty across folds/seeds present
- [ ] Limitations section written (regimes, capacity, data holes)
- [ ] Decision enum set
- [ ] No fake metrics / invented API citations
- [ ] Floppydisk / General.exchange referenced only as EXTERNAL where applicable

## Checklist — Export Candidate (Toward General.exchange)

- [ ] Validation status in allowed set \(\mathcal{A}\)
- [ ] Provenance embedded
- [ ] Uncertainty visible in the artifact (not only a point signal)
- [ ] Human-readable caveats attached
- [ ] Strategy vs signal distinction preserved

> **PLANNED**
> Export gates will need code. Until then, treat exports as **forbidden by default** in documentation examples.

---

## Reporting Structure (Recommended)

When publishing an internal research note:

1. **Question & hypothesis**
2. **Data & information set**
3. **Methods (model / strategy)**
4. **Protocol (splits, costs, seeds, budget)**
5. **Baselines**
6. **Results (primary first)**
7. **Diagnostics (calibration, ablations, stress)**
8. **Integrity statement**
9. **Limitations**
10. **Decision & next experiments**
11. **Manifest / reproducibility appendix**

Omit marketing. Include negative results.

---

## Anti-Patterns

| Anti-pattern | Replace with |
|--------------|--------------|
| Tune on test | Vault + declared search on train/val only |
| Report best seed only | Distribution over seeds |
| Sharpe without costs | \(\mu(\pi; \mathbb{Q}, \mathcal{C})\) |
| “AI says buy” | Forecast object + validation status + signal/strategy split |
| Notebooks as archive | Manifested replay bundle |
| Silent EXTERNAL assumptions | Explicit Floppydisk contract versions when they exist |

---

## Relationship to Current Repository State

| Methodology piece | Today |
|-------------------|-------|
| Written process | This document (**RESEARCH**) |
| Experiment runner | Not IMPLEMENTED |
| Manifest format | PLANNED |
| Leakage test suite | Not IMPLEMENTED |
| Data versioning integration | EXTERNAL / PLANNED |
| CI reproducibility checks | Not IMPLEMENTED |

Methodology precedes machinery. Machinery without methodology recreates backtest theater at scale.

---

## Closing Standard

A senior quant standard for Robber Baron:

> If another competent researcher, given only the archived bundle, cannot reproduce the reported metrics within \(\varepsilon\) and understand the limitations, **you do not yet have a research result**—you have a demonstration.

OBSERVE carefully. LEARN under constraint. SIMULATE uncertainty. EVALUATE without mercy.
