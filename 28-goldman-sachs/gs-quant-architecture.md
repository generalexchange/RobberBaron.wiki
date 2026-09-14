# GS Quant Architecture

> **Status:** EXTERNAL REFERENCE / RESEARCH  
> **As of:** documentation pass 2026-09  
> **Affiliation:** Robber Baron is **not** affiliated with or endorsed by Goldman Sachs.  
> **Robber Baron integration:** **PLANNED / CONCEPTUAL** — no engine code in repo.

---

## Simple View

Architecture documentation here describes **observable public design habits** in GS Quant—not a verified internal Goldman Sachs systems map. The useful lesson is structural: **separate what you trade from where markets are observed from what you want to compute from the numeric answer and its metadata**.

Robber Baron should adopt that separation when its engine exists. Today this page informs **PLANNED** module boundaries under [`../01-architecture/`](01-architecture/).

---

## Practical View

### Layered mental model

```mermaid
flowchart TB
  subgraph presentation [Presentation / ergonomics]
    NB[Notebooks examples reports]
  end
  subgraph domain [Domain layer EXTERNAL reference]
    INST[Instruments positions]
    CTX[Market context as-of]
    MEAS[Measures requests]
  end
  subgraph analytics [Analytics engines]
    PRC[Pricing sensitivities]
    RSK[Risk aggregation]
    PFO[Portfolio analytics]
    SCN[Scenarios]
  end
  subgraph foundation [Scientific foundation]
    NP[NumPy SciPy pandas]
  end
  subgraph platform [Platform edge EXTERNAL optional]
    SESS[Session hosted data]
  end
  NB --> domain
  domain --> analytics
  analytics --> foundation
  domain -.-> platform
```

**Robber Baron rule:** platform edge must not pierce the domain→analytics boundary for core research runs.

### Module boundary themes (conceptual map)

Public GS Quant layouts evolve; treat this table as **study scaffolding**—verify against your installed version.

| Layer | Conceptual responsibility | RB planned analogue |
|-------|---------------------------|---------------------|
| Identity & symbology | Tickers, FIGI-like ids, currency | Floppydisk instrument registry |
| Instrument grammar | Cash, swaps, options, baskets | Strategy structure definitions |
| Market context | Curves, surfaces, fixings, as-of | PIT snapshot contract |
| Pricing | Present value, greeks | QuantLib + RB MC (**PLANNED**) |
| Risk | VaR-like measures, sensitivities | [`../12-risk/`](12-risk/) |
| Portfolio | Weights, optimization, attribution | [`../13-portfolio/`](13-portfolio/) |
| Simulation | Paths, scenarios | [`../11-monte-carlo/`](11-monte-carlo/) |
| Data access | Historical series, corporate actions | Floppydisk (**EXTERNAL**) |
| Session | Auth, entitlements | **Excluded from RB core** |

### Composability patterns worth copying (**CONCEPTUAL**)

#### 1. Typed instruments beat anonymous bags

**Problem:** `dict[str, Any]` that silently gains keys between notebook cells.  
**Pattern:** Instrument objects with validated fields and explicit serialization.  
**RB application:** `ForecastObject`, `SimulationSpec`, `StrategyHypothesis` with schema versions.

#### 2. Context is not global implicit state

**Problem:** "It worked yesterday" because curve date drifted.  
**Pattern:** Market context object threaded through requests.  
**RB application:** Mandatory Floppydisk as-of on every compute request (ADR-009 themes).

#### 3. Declarative measure requests

**Problem:** Copy-paste pricing scripts diverge.  
**Pattern:** Request object describing economic quantity + parameters.  
**RB application:** `RiskRequest(measure="ES", level=0.975, horizon=10d)` (**PLANNED**).

#### 4. Results carry metadata

**Problem:** A number without units, measure, or model version.  
**Pattern:** Result envelopes with lineage fields.  
**RB application:** Validation reports linking data hash, model id, seed policy.

#### 5. Optional heavy dependencies as extras

**Problem:** `pip install` pulls half the internet for one feature.  
**Pattern:** Extras / lazy imports in mature packages.  
**RB application:** `robber-baron[mc]`, `[torch]`, `[dev]` extras (**PLANNED**).

### Request lifecycle (conceptual sequence)

```mermaid
sequenceDiagram
  participant U as Researcher
  participant I as Instrument
  participant C as Context
  participant M as MeasureRequest
  participant E as Engine
  participant R as Result
  U->>I: define structure
  U->>C: bind as-of market
  U->>M: specify measure
  I->>M: attach
  C->>M: attach
  M->>E: dispatch
  E->>R: values + metadata
  R->>U: inspect replay log
```

Robber Baron should log the same tuple for reproducibility ([`../16-research/reproducibility.md`](16-research/reproducibility)).

### Packaging and import hygiene

| Habit | Why it matters for RB |
|-------|----------------------|
| Namespace packages vs flat scripts | Prevents circular import disasters |
| Public vs internal module paths | Clear semver surfaces |
| Examples as integration tests | Honest docs when code exists |
| CHANGELOG for breaking changes | Downstream pin safety |

Short-form policy lives in [`../22-open-source/gs-quant-case-study.md`](22-open-source/gs-quant-case-study); this page extends into **layer diagrams**.

### Anti-patterns observed in the wild (not GS-specific)

| Anti-pattern | RB response |
|--------------|-------------|
| `from gs_quant import *` in core | Adapter module with narrow surface |
| Hidden network calls in import | Lazy init; explicit `connect()` at edge |
| Notebook as production API | Extract request objects + CLI |
| Monkey-patching instrument classes | Versioned schemas instead |

---

## Deep View

### Architecture invariants (proposed for Robber Baron)

These are **PLANNED** ADR candidates inspired by GS Quant study—not copies of upstream code.

| ID | Invariant | Rationale |
|----|-----------|-----------|
| A1 | Pure numerical core | JAX-friendly replay; testability |
| A2 | Context immutability per run | Eliminates silent as-of drift |
| A3 | Measure definitions are data | Serialize requests for MLflow-style tracking |
| A4 | Platform I/O at outer shell | ADR-002 ownership |
| A5 | Forecast measure ≠ risk-neutral measure | [`../09-options/risk-neutral-vs-real-world.md`](09-options/risk-neutral-vs-real-world) |

### Functional core, imperative shell

```text
         ┌─────────────────────────────────────┐
 shell   │  IO: Floppydisk, files, optional SDK │
         └─────────────────┬───────────────────┘
                           │ contexts requests
         ┌─────────────────▼───────────────────┐
  core   │  pure: transforms simulations risk  │
         └─────────────────┬───────────────────┘
                           │ results
         ┌─────────────────▼───────────────────┐
 shell   │  reports validation artifacts       │
         └─────────────────────────────────────┘
```

GS Quant public examples sometimes blur shell/core in notebooks; Robber Baron should **not** enshrine that blur in production paths.

### Concurrency and scale (study notes)

Institutional toolkits often assume:

- Vectorized batch pricing over books  
- Parallel scenario grids  
- Caching keyed by `(instrument_hash, context_hash, measure)`

Robber Baron **PLANNED** alignment:

| Concern | RB direction |
|---------|--------------|
| Batch MC paths | [`../11-monte-carlo/monte-carlo-performance.md`](11-monte-carlo/monte-carlo-performance) |
| Deterministic replay | Seed policy + batch ids |
| Distributed scale | Optional Ray/Dask (**PLANNED**); not day-one |

Do not assume GS Quant's scale choices fit RB's early research scope.

### Extension points vs forks

| Strategy | When | Risk |
|----------|------|------|
| Adapter wraps GS types | Narrow interop (**PLANNED**) | Upstream API drift |
| Fork internal module | Almost never | License + maintenance |
| Reimplement pattern natively | Core RB semantics | Engineering cost |
| Study-only | Default today | None |

Decision matrix: [gs-quant-integration-strategy.md](gs-quant-integration-strategy).

### Observability hooks (conceptual)

Mature quant architectures log:

- Request JSON (minus secrets)  
- Engine version vector  
- Timing per measure  
- Numerical tolerance flags

Robber Baron **PLANNED** research ops: [`../16-research/experiment-tracking.md`](16-research/experiment-tracking).

### Testing architecture (when RB code exists)

| Layer | Test type |
|-------|-----------|
| Instrument schemas | Property-based validation |
| Pricing | Golden values vs reference |
| MC | Distribution moments sanity |
| Risk | Coherence checks on toy books |
| Adapters | Contract tests vs GS pin (**if used**) |

Today: **no automated tests** in repo—document conventions only ([`../19-developer/testing.md`](19-developer/testing)).

---

## Mapping GS themes → Robber Baron packages (**PLANNED**)

```mermaid
flowchart LR
  subgraph gsq [GS Quant themes EXTERNAL]
    GI[instruments]
    GM[measures]
    GP[portfolio]
  end
  subgraph rb [Robber Baron PLANNED]
    RF[robber_baron.forecast]
    RM[robber_baron.monte_carlo]
    RS[robber_baron.strategy]
    RR[robber_baron.risk]
    RV[robber_baron.validation]
  end
  GI -. patterns .-> RS
  GM -. patterns .-> RR
  GP -. patterns .-> RS
  RF --> RM --> RR --> RV
```

Implementation map: [`../19-developer/implementation-map.md`](19-developer/implementation-map).

---

## Failure modes

| Failure | Consequence |
|---------|-------------|
| Context leaked via globals | Irreproducible research |
| Measure strings without registry | Typos become silent wrong greeks |
| Adapter in core import graph | CI coupled to external pin |
| Missing as-of on interop | Lookahead in hybrid pipelines |

---

## See also

- [gs-quant-overview.md](gs-quant-overview)  
- [gs-quant-integration-strategy.md](gs-quant-integration-strategy)  
- [`../01-architecture/architecture.md`](01-architecture/architecture)  
- [`../01-architecture/research-vs-production.md`](01-architecture/research-vs-production)  
- [`../22-open-source/gs-quant-case-study.md`](22-open-source/gs-quant-case-study)
