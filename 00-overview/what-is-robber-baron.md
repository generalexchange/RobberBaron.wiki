# What Is Robber Baron?

> **Status:** RESEARCH / PLANNED definition. See [`current-state.md`](00-overview/current-state) — there is no executable engine in this repository yet.
>
> **Brand:** Always **Robber Baron** (two words) in prose. Code identifiers may use `RobberBaron` or `robber_baron`. Never “Robert Baron.”

---

## Tagline

**OBSERVE. LEARN. SIMULATE. EVALUATE.**

| Verb | Meaning in this system |
|------|------------------------|
| **OBSERVE** | Ingest market state and contextual intelligence without pretending observation is causation |
| **LEARN** | Fit models that map features to forecasts under explicit assumptions |
| **SIMULATE** | Propagate uncertainty through Monte Carlo and scenario engines |
| **EVALUATE** | Score strategies and risk under validation discipline—not narrative fit |

---

## Simple View

**Robber Baron is intended to be an ML + Monte Carlo research engine for quantitative finance.**

In plain language: it sits between *what the market looks like* (and what context says about that look) and *what a trading system might do about it*. It does not “know the future.” It constructs **hypotheses**—forecasts, signals, strategy sketches, risk distributions—and subjects them to simulation and validation.

Upstream and downstream are sibling products, not folders in this repo:

```mermaid
flowchart LR
  FD[Floppydisk<br/>EXTERNAL]
  RB[Robber Baron<br/>PLANNED]
  GE[General.exchange<br/>EXTERNAL]

  FD -->|market data + context| RB
  RB -->|theses, biases, strategies,<br/>risk views, signals| GE
```

- **Floppydisk (EXTERNAL):** market data and contextual intelligence (including RAG/CAG-style context).
- **Robber Baron (this repo’s intended product):** quantitative transformation—features, models, forecasts, Monte Carlo, strategies, risk, validation.
- **General.exchange (EXTERNAL):** product surface that consumes Robber Baron outputs for users and workflows.

> **IMPORTANT**
> Robber Baron is not a brokerage, not a data vendor, and not a retail trading app. It is (planned as) the quantitative middle: research computation under uncertainty.

---

## What Robber Baron Is

### Working definition

**Robber Baron** = a planned system for:

1. Turning observed market state + features into **probabilistic forecasts**.
2. Turning forecasts (and related signals) into **strategy hypotheses**.
3. Propagating those hypotheses through **Monte Carlo / scenario simulation**.
4. Producing **risk analytics** on simulated paths.
5. Binding all of the above to a **validation and research-result** discipline.

Formally (aspirational):

\[
\begin{aligned}
\text{MarketState},\; \text{Context}
&\;\xrightarrow{\;\text{Features}\;}\;
\mathbf{x}_t \\
\mathbf{x}_t
&\;\xrightarrow{\;\text{Model}\;}\;
\hat{F}_{t+h} \\
\hat{F}_{t+h}
&\;\xrightarrow{\;\text{Strategy}\;}\;
\pi \\
\pi,\; \hat{F}
&\;\xrightarrow{\;\text{Monte Carlo}\;}\;
\{\omega^{(k)}\}_{k=1}^{K} \\
\{\omega^{(k)}\}
&\;\xrightarrow{\;\text{Risk + Validation}\;}\;
\text{ResearchResult}
\end{aligned}
\]

Where \(\hat{F}\) denotes a forecast *distribution* (or a structured probabilistic object), not a single magic number.

### Core technical pillars (PLANNED)

| Pillar | Role |
|--------|------|
| Machine learning / statistical learning | Learn mappings from features to forecasts under regularization and validation |
| Monte Carlo methods | Sample futures consistent with model dynamics, shocks, and constraints |
| Strategy evaluation | Map decisions to P&L and exposure paths |
| Risk analysis | Summarize path ensembles (tails, drawdowns, concentrations) |
| Research integrity | Reproducibility, leakage control, baselines, honest reporting |

---

## What Robber Baron Is Not

Clarity here prevents architectural drift.

| It is not… | Why that matters |
|------------|------------------|
| A guarantee of profit | Forecasts are hypotheses; markets are adversarial and non-stationary |
| A replacement for Floppydisk | Data and context live upstream (**EXTERNAL**) |
| General.exchange itself | UX, distribution, and product workflows live downstream (**EXTERNAL**) |
| A live execution OMS/EMS | Order routing and brokerage connectivity are out of core research scope |
| A black-box “AI trader” | Every stage should be inspectable: data → features → model → forecast → sim → validation |
| Proof of a thesis | Simulation and backtests inform; they do not certify |
| Affiliated with Goldman Sachs | GS Quant may be cited as an **architectural reference** only—never as affiliation |

> **WARNING**
> Marketing language (“alpha engine,” “sure signals”) has no place in this documentation set. Prefer operational verbs: observe, learn, simulate, evaluate.

---

## Ecosystem Position

### Floppydisk → Robber Baron → General.exchange

```mermaid
flowchart TB
  subgraph Upstream["Floppydisk — EXTERNAL"]
    MD[Market data]
    CX[Contextual intelligence<br/>RAG / CAG-style context]
  end

  subgraph Core["Robber Baron — PLANNED in this repo"]
    FE[Features]
    MDLS[Models]
    FC[Forecasts]
    MC[Monte Carlo]
    ST[Strategies]
    RK[Risk]
    VL[Validation]
    RR[Research Result]
  end

  subgraph Downstream["General.exchange — EXTERNAL"]
    TH[Market theses]
    BI[Trading biases]
    OS[Options / strategy views]
    SG[Trade signals]
    RV[Risk views]
  end

  MD --> FE
  CX --> FE
  FE --> MDLS --> FC --> MC
  FC --> ST
  MC --> ST
  ST --> RK
  MC --> RK
  RK --> VL
  ST --> VL
  FC --> VL
  VL --> RR
  RR --> TH
  RR --> BI
  RR --> OS
  RR --> SG
  RR --> RV
```

> **IMPLEMENTATION NOTE**
> Integration contracts with Floppydisk and General.exchange are **not defined in code** in this repository today. The diagram is architectural intention.

### Boundary rules

1. **Robber Baron should not become a data lake.** Prefer consuming Floppydisk contracts over re-implementing market data infra.
2. **Robber Baron should not become the product UI.** Prefer emitting structured research artifacts for General.exchange.
3. **Robber Baron should not silently merge research and live trading risk.** Separation of research evaluation from production execution is a design invariant (**PLANNED** enforcement).

---

## Research Pipeline

The canonical pipeline—status **PLANNED** as software, **RESEARCH** as methodology:

**DATA → FEATURES → MODELS → FORECASTS → MONTE CARLO → STRATEGIES → RISK → VALIDATION → RESEARCH RESULT**

```mermaid
flowchart LR
  A[DATA] --> B[FEATURES]
  B --> C[MODELS]
  C --> D[FORECASTS]
  D --> E[MONTE CARLO]
  E --> F[STRATEGIES]
  F --> G[RISK]
  G --> H[VALIDATION]
  H --> I[RESEARCH RESULT]

  D -.-> F
  E -.-> G
  H -.->|reject / revise| C
```

### Stage notes

| Stage | Question it answers | Failure mode if skipped |
|-------|---------------------|-------------------------|
| **DATA** | What was observed, when, and under what quality constraints? | Garbage in; silent survivorship and timestamp lies |
| **FEATURES** | What representation preserves information without leaking the future? | Leakage; spurious “edge” |
| **MODELS** | What mapping from features to predictive structure is hypothesized? | Unfalsifiable curve-fitting |
| **FORECASTS** | What distribution (or structured prediction) is asserted for horizon \(h\)? | Point forecasts treated as certainty |
| **MONTE CARLO** | What ensemble of paths is consistent with the forecast and stress assumptions? | Single-path storytelling |
| **STRATEGIES** | What decision rule maps forecasts/state into positions or option structures? | Forecasts with no decision semantics |
| **RISK** | What happens to P&L and constraints across the ensemble? | Strategy judged only on mean return |
| **VALIDATION** | Does the claim survive holdout, baselines, and integrity checks? | Backtest theater |
| **RESEARCH RESULT** | What is archived as the reproducible claim? | Irreproducible folklore |

> **RESEARCH NOTE**
> Arrows are not a license to automate the whole loop without human judgment. Automation without validation discipline accelerates self-deception.

---

## Practical View — Intended Inputs and Outputs

### Intended inputs (from Floppydisk and config)

| Input class | Examples (conceptual) | Status |
|-------------|----------------------|--------|
| Market observations | Prices, volumes, surfaces, corporate actions (as provided upstream) | EXTERNAL / PLANNED consumption |
| Context | Documents, events, retrieved passages, structured metadata | EXTERNAL / PLANNED consumption |
| Research config | Horizons, universes, costs, constraints, seeds | PLANNED |
| Model specs | Architecture, loss, priors, training windows | PLANNED |

### Intended outputs (toward General.exchange and research archives)

| Output class | Meaning | Status |
|--------------|---------|--------|
| Market thesis | Structured narrative + quantitative backbone | PLANNED |
| Trading bias | Directional / relative / volatility stance with uncertainty | PLANNED |
| Strategy sketch | Rules, instruments, sizing logic (esp. options structures) | PLANNED |
| Risk analysis | Ensemble metrics, scenario tables, constraint breaches | PLANNED |
| Trade signals | Actionable *candidates* with provenance—not orders | PLANNED |
| Research result | Bundle: code + data refs + model + config + seed + env + metrics | PLANNED |

> **WARNING**
> “Actionable” does not mean “approved for live capital.” It means “sufficiently specified to evaluate.” Live trading gates are a separate concern.

---

## Three-Level Definition of a Forecast Object

### Simple

A forecast is a **claim about the future stated as uncertainty**, not as destiny. “Volatility may rise” is a vibe. “A predictive distribution for 10-day realized vol with calibration diagnostics” is a forecast object.

### Practical

A forecast artifact should carry:

- Target definition (what exactly is predicted)
- Horizon \(h\)
- Timestamp of information set \(\mathcal{I}_t\) (no peeking beyond \(t\))
- Predictive object (distribution, quantiles, scenarios, or model that induces them)
- Provenance (model id, feature set id, config hash)
- Validation status (unvalidated / provisional / rejected / accepted for further study)

### Mathematical

Let \(\mathcal{I}_t\) be the information set available at \(t\). A forecast for horizon \(h\) is a probability kernel:

\[
\hat{P}_{t,h}(\,\cdot\,) \;=\; \hat{P}(\, Y_{t+h} \in \cdot \mid \mathcal{I}_t \,).
\]

Point estimates \(\hat{y}_{t+h} = \mathbb{E}_{\hat{P}}[Y_{t+h}]\) are **summaries**, not replacements, of \(\hat{P}_{t,h}\).

Monte Carlo draws \(\{Y^{(k)}_{t+h}\}\) approximate functionals:

\[
\hat{\rho} \;=\; \frac{1}{K}\sum_{k=1}^{K} \rho\!\left(Y^{(k)}\right)
\;\approx\;
\mathbb{E}_{\hat{P}}[\rho(Y)].
\]

---

## Relationship to Options and “Strategies”

The root README mentions options strategies. In Robber Baron’s intended vocabulary:

- An **options strategy** is a decision rule over instruments and structures (spreads, flies, hedges), parameterized by forecasts and risk constraints.
- It is evaluated on **simulated and historical path ensembles**, with transaction costs and constraints treated as first-class (**PLANNED**).
- It is not “the model.” Models produce forecasts; strategies consume them.

See [`terminology.md`](00-overview/terminology) for canonical definitions of signal vs strategy vs model.

---

## OBSERVE · LEARN · SIMULATE · EVALUATE — Expanded

```mermaid
flowchart TB
  O[OBSERVE<br/>Data + context → features]
  L[LEARN<br/>Features → models → forecasts]
  S[SIMULATE<br/>Forecasts → path ensembles]
  E[EVALUATE<br/>Strategies + risk → validation → result]

  O --> L --> S --> E
  E -->|revise hypothesis| L
  E -->|fix features / leakage| O
```

| Loop | Healthy behavior | Unhealthy behavior |
|------|------------------|--------------------|
| Observe → Learn | Features versioned; timestamps audited | Silent rescaling using future stats |
| Learn → Simulate | Forecast uncertainty preserved | Collapse to a single path |
| Simulate → Evaluate | Baselines and costs included | Report only best seed |
| Evaluate → Observe/Learn | Documented rejection/revision | Quiet hyperparameter fishing |

---

## Current Reality Check

| Statement | Label |
|-----------|-------|
| Robber Baron is defined as ML + Monte Carlo for quant research | RESEARCH / PLANNED |
| Pipeline stages exist as code modules | Not IMPLEMENTED |
| Floppydisk integration | EXTERNAL + PLANNED |
| General.exchange integration | EXTERNAL + PLANNED |
| You can run the pipeline today from this repo | **False** |

See [`current-state.md`](00-overview/current-state).

---

## One-Sentence Canonical Blurb (for humans)

**Robber Baron is the planned quantitative research engine that observes market and contextual data, learns probabilistic forecasts, simulates consequences under uncertainty, and evaluates strategies and risk—feeding structured research outputs to General.exchange while consuming Floppydisk as upstream intelligence.**

Use that sentence. Do not inflate it.
