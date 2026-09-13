# Computation Flow

> **Document status:** Architectural intent  
> **Implementation status:** All engines and runtimes described are **PLANNED**.  
> **Brand:** Robber Baron

---

## Purpose

If [data-flow.md](01-architecture/data-flow) is *where facts travel*, this document is *how computation proceeds* from features to a research result: the ordered transforms, their inputs/outputs, and the discipline that keeps fancy math from becoming self-deception.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | What each compute stage is trying to achieve |
| **L2** | Planned computational contracts and object types |
| **L3** | Numerical, statistical, and organizational failure modes |

---

## 1. Computational spine

```mermaid
flowchart TB
  FS[Feature Store read PLANNED]
  ML[ML fit / predict PLANNED]
  FD[Forecast distribution assembly]
  ST[Strategy / options construction]
  MC[Monte Carlo propagation]
  RK[Risk evaluation]
  VAL[Validation / walk-forward]
  SC[Strategy scoring]
  RR[Research result assembly]

  FS --> ML --> FD --> ST --> MC --> RK --> VAL --> SC --> RR
```

> **Concept:** Validation may wrap earlier stages (e.g., re-run ML across folds). The diagram shows the **logical** spine for a single evaluated candidate, not necessarily a single linear job.

---

## 2. From features to research result

### 2.1 Feature read (compute boundary entry)

**L1.** Computation begins when a run declares: universe, decision horizon, feature set version, and clocks.

**L2 (PLANNED).** A `FeatureQuery` returns a matrix/panel \(X_{t}\) with lineage. No anonymous arrays.

**L3.** If the query layer allows future rows “for convenience,” every later stage is compromised.

---

### 2.2 ML computation

**L1.** Estimate a mapping from features to predictive structure for future outcomes \(Y\).

**L2 (PLANNED).** Training objective and model class are experiment metadata. Inference emits parameters of a predictive distribution, quantiles, or latent factors — not a lone `{buy, sell}` enum.

**L3.** Hyperparameter search nested incorrectly inside walk-forward is leakage’s cousin.

> **Callout — Forecast, not oracle:** ML answers “what distributions are plausible?” not “what must you trade?”

---

### 2.3 Forecast distribution assembly

**L1.** Normalize heterogeneous model outputs into a common **forecast object**.

**L2 (PLANNED).** A forecast object includes:

- horizon(s)  
- underlyer / instrument scope  
- representation (parametric / quantile / scenario)  
- calibration notes  
- model + feature versions  

**L3.** Mixing horizons without saying so produces strategies that hedge the wrong risk.

```mermaid
flowchart LR
  RAW[Raw model tensors] --> NORM[Normalize units / calendars]
  NORM --> CAL[Optional calibration]
  CAL --> OBJ[ForecastDistribution]
  OBJ --> ST[Strategy builder]
  OBJ --> MC[Monte Carlo]
```

---

### 2.4 Options / strategy construction

**L1.** Translate views into candidate payoffs and constraints.

**L2 (PLANNED).** Algorithms may include template libraries (verticals, calendars, risk reversals, hedges) and search under constraints (max loss, delta budget, liquidity filters).

Computational outputs:

- leg list with ratios  
- theoretical payoff function \(\Pi(S)\) or path functional \(\Pi(\path)\)  
- feasibility flags  

**L3.** Continuous optimization that ignores tick size, lot size, and open interest invents fantasy edges.

---

### 2.5 Monte Carlo — uncertainty engine

**L1.** Push uncertainty through nonlinear payoffs.

**L2 (PLANNED).**

1. Draw scenarios or paths from the forecast object (and any residual model).  
2. Evaluate \(\Pi\) on each draw.  
3. Aggregate to distributions of P&amp;L, Greeks (if pathwise/AD methods used), and constraint breach rates.  
4. Record seed, `n_paths`, variance reduction settings.

**L3.** Correlated multi-asset MC with independent marginals is a silent wrong answer.

> **Invariant:** Monte Carlo **propagates** belief; it does not mint new information.

---

### 2.6 Risk evaluation

**L1.** Interpret simulation (and analytic) outputs as risk.

**L2 (PLANNED).** Compute:

- tail statistics (e.g., quantile losses)  
- scenario shocks orthogonal to the generative model (policy stress)  
- limit checks vs configured risk budgets  
- liquidity / capacity sketches when data allows  

**L3.** Using the same scenarios for “edge” and “stress” without disclosure double-counts optimism.

---

### 2.7 Validation

**L1.** Ask whether the recipe survives time.

**L2 (PLANNED).** Walk-forward:

```mermaid
gantt
  title Walk-forward folds CONCEPT
  dateFormat  X
  axisFormat %s
  section Fold1
  Train           :a1, 0, 3
  Embargo         :a2, 3, 4
  Test            :a3, 4, 5
  section Fold2
  Train           :b1, 0, 5
  Embargo         :b2, 5, 6
  Test            :b3, 6, 7
```

Validation computes out-of-fold metrics on forecasts, strategies, and scores — with purging around label horizons.

**L3.** Validating only sharpe of a point backtest while ignoring distribution calibration misses the product’s soul.

---

### 2.8 Strategy scoring

**L1.** Compress into a comparable research score \(s\).

**L2 (PLANNED).** Example conceptual form (not a committed formula):

\[
s = f(\underbrace{\mathbb{E}[u(\Pi)]}_{\text{utility}},\;
\underbrace{\rho(\Pi)}_{\text{risk}},\;
\underbrace{\nu}_{\text{validation robustness}},\;
\underbrace{\kappa}_{\text{implementation realism}})
\]

with versioned \(f\).

**L3.** If researchers optimize directly against \(s\) without holdout, \(s\) becomes the new overfit target.

---

### 2.9 Research result assembly

**L1.** Package computation outputs into an artifact humans and General.exchange can consume.

**L2 (PLANNED).** Assembly is mostly deterministic packaging + optional LLM-assisted narrative grounded in the numbers.

**L3.** Narratives must cite quantitative sections; unsupported adjectives are stripped or flagged.

---

## 3. Control flow vs data dependencies

```mermaid
flowchart TB
  subgraph Control["Orchestration PLANNED"]
    ORCH[Run orchestrator]
    CFG[Config / policy versions]
    META[Metadata store]
  end

  subgraph Compute["Compute workers PLANNED"]
    PY[Python research workers]
    RS[Rust hot-path workers optional]
  end

  ORCH --> CFG
  ORCH --> PY
  ORCH --> RS
  PY --> META
  RS --> META
```

- **Python (PLANNED):** research flexibility, glue, many ML ecosystems.  
- **Rust (PLANNED):** performance-sensitive simulation when measured need exists.  
- Parity tests bind them.

See [python-rust-coreml.md](01-architecture/python-rust-coreml).

---

## 4. Idempotency and reproducibility

A compute run is defined by:

```text
run_id ← hash(
  code_version,
  floppydisk_version,
  feature_set_version,
  model_recipe,
  forecast_config,
  strategy_search_config,
  mc_config including seeds,
  risk_config,
  score_version,
  universe + clocks
)
```

> **Invariant:** Same hash → same research result (bit-stable where feasible; otherwise tolerance-documented).

---

## 5. Parallelism (planned)

| Stage | Parallelism opportunity | Caution |
|-------|-------------------------|---------|
| Feature materialization | by symbol / partition | PIT joins across partitions |
| Walk-forward folds | by fold | no state leak across folds |
| Monte Carlo paths | by path batch | reduction order / RNG streams |
| Strategy candidates | by candidate | shared forecast must be immutable |

---

## 6. What computation must refuse

| Request | Response |
|---------|----------|
| “Just give me the trade” without distribution + validation | Refuse / incomplete artifact |
| LLM-estimated option price as MC input | Refuse |
| Train on full sample then “test” on a random subset of the same period | Refuse as validation |
| Score-only optimization with no risk report | Refuse |

---

## 7. Related documents

- [architecture.md](01-architecture/architecture) — equation and layers  
- [data-flow.md](01-architecture/data-flow) — movement and clocks  
- [research-vs-production.md](01-architecture/research-vs-production)  
- [adr/ADR-007-monte-carlo-uncertainty-engine.md](01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine)  
- [adr/ADR-008-ml-as-forecast-not-trade-oracle.md](01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle)  
- [adr/ADR-010-walk-forward-validation.md](01-architecture/adr/ADR-010-walk-forward-validation)  

---

*Computation without validation is expensive storytelling. Robber Baron plans for both.*
