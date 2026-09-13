# Implementation Map (PLANNED)

> **Status:** PLANNED module responsibilities  
> **As of:** documentation pass 2026-09  
>
> No application modules exist on disk. This map describes **intended** ownership so future scaffolding has a place to land.

---

## Pipeline → module ownership

```text
DATA → FEATURES → MODELS → FORECASTS → MONTE CARLO → STRATEGIES → RISK → VALIDATION → RESEARCH RESULT
```

| Stage | Planned module focus | Primary docs |
|-------|----------------------|--------------|
| Data access | Adapters to Floppydisk (EXTERNAL) | `02-floppydisk`, `03-market-data` |
| Features | PIT feature engineering | `07-financial-machine-learning/features` |
| Models | Statistical + ML learners | `04`–`07` |
| Forecasts | Distributional outputs | `10-strategies/forecast-distributions` |
| Options math | Pricing, greeks, surfaces | `09-options` |
| Strategies | Structure selection / payoff maps | `10-strategies` |
| Monte Carlo | Path engines, VR techniques | `11-monte-carlo` |
| Risk | VaR/ES, drawdown, factor | `12-risk` |
| Portfolio | Construction / exposure | `13-portfolio` |
| Backtesting | Honest simulation of decisions | `14-backtesting` |
| Validation | Walk-forward, purge, calibration | `15-model-validation` |
| Research ops | Experiment tracking discipline | `16-research` |
| Marketplace hooks | Downstream packaging of theses | `17-strategy-marketplace` |
| Compute economics | Cost-aware run policy | `18-compute-economics` |

---

## Runtime ownership (PLANNED)

```mermaid
flowchart TB
  subgraph py [Python research]
    FEAT[features]
    ML[models]
    VAL[validation]
    ORCH[orchestration]
  end
  subgraph rs [Rust optional]
    MC[monte_carlo kernels]
    OPT[numeric options kernels]
  end
  subgraph cml [Core ML optional]
    INF[selected inference]
  end
  FD[Floppydisk EXTERNAL] --> FEAT
  FEAT --> ML --> ORCH
  ORCH --> MC
  ORCH --> OPT
  ML -.-> INF
  ORCH --> GE[General.exchange EXTERNAL]
```

---

## Suggested future package responsibilities

| Package / area | Owns | Does not own |
|----------------|------|--------------|
| `features` | Transforms, as-of joins | Raw vendor ingest |
| `models` | Fit/predict APIs | Broker routing |
| `forecasts` | Distribution containers | UI charting |
| `options` | Pricing & greeks under stated models | Exchange matching engines |
| `strategies` | Payoff / structure logic | Order lifecycle |
| `monte_carlo` | Path generation & reductions | Data storage |
| `risk` | Metrics on paths/positions | Regulatory filings automation claim |
| `validation` | Splits, scores, reports | Marketing narratives |
| `io_floppydisk` | EXTERNAL adapters | Becoming Floppydisk |

Names are provisional.

---

## Build sequence hint

See [`../25-roadmap/`](../25-roadmap/) for sequencing. Engineering intuition:

1. Schemas + PIT feature discipline  
2. Reference pricing / MC in Python  
3. Validation harness  
4. Only then acceleration and API surfaces  

---

## Related docs

- [code-to-documentation-mapping.md](19-developer/code-to-documentation-mapping)  
- [`../01-architecture/system-components.md`](../01-architecture/system-components.md)  

---

*Planned implementation map for Robber Baron modules that do not exist yet.*
