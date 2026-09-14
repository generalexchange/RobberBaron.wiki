# Institutional Research Lifecycle

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`../16-research/computational-provenance.md`](16-research/computational-provenance), [`../16-research/deterministic-research.md`](16-research/deterministic-research), [`model-governance-validation.md`](model-governance-validation)

---

## Executive Summary

Institutional quant research separates **exploratory** work from **validated** models and **production** systems. A reproducible pipeline requires frozen datasets, versioned code, configuration, seeds, and output snapshots — from research question through monitoring and retirement.

> **CONCEPTUAL**  
> Robber Baron’s nine-level stack ([`../27-institutional-quant/quantitative-stack.md`](27-institutional-quant/quantitative-stack)) maps to this lifecycle.

---

## Lifecycle Stages

```mermaid
flowchart LR
  RQ[Research question] --> DS[Data specification PIT]
  DS --> FE[Feature engineering]
  FE --> VD[Validation design]
  VD --> SIM[Simulation backtest]
  SIM --> PP[Paper portfolio]
  PP --> SH[Shadow mode]
  SH --> RL[Controlled rollout]
  RL --> MON[Monitoring]
  MON --> RET[Retirement]
```

| Stage | Gate |
|-------|------|
| Exploratory | None — sandbox only |
| Validated research | Independent review, reproducibility pack |
| Production model | Governance approval, limits wired |
| Trading control | Kill switches, reconciliation |

---

## Reproducibility Artifacts

Minimum bundle for any published research result:

| Artifact | Content |
|----------|---------|
| **Dataset version** | Floppydisk snapshot ID, vintage rules |
| **Code revision** | Git commit hash |
| **Configuration** | YAML/JSON parameters |
| **Random seed** | MC and ML seeds |
| **Environment** | Dependency lockfile |
| **Assumptions** | Human-readable memo |
| **Output snapshot** | Hashed result files |

See [`../16-research/computational-provenance.md`](16-research/computational-provenance).

---

## Separation of Concerns

**Signal research** ≠ **executable strategy simulation**:

- Signal: predictive feature, no costs
- Simulation: fills, slippage, borrow, capacity ([`../14-backtesting/execution-model.md`](14-backtesting/execution-model))

Mixing stages inflates reported performance.

---

## Point-in-Time Discipline

All stages must respect:

- Event time vs availability time
- Macro revisions
- Options chain as-of timestamps

Docs: [`../27-institutional-quant/temporal-correctness.md`](27-institutional-quant/temporal-correctness)

---

## Shadow Deployment

Run production model **parallel** to incumbent without capital:

- Compare signals, risk, P&L **paper**
- Detect drift before cutover
- Duration must cover multiple regimes (often months)

---

## Retirement Criteria

- Persistent OOS degradation
- Data source deprecation
- Regulatory / governance finding
- Superseded by challenger with better validation

---

## Failure Modes

- **Notebook-only research** — not reproducible
- **Implicit lookahead** — invalid promotion
- **Config drift** — prod ≠ validated
- **Hero backtest** — one lucky seed

---

## Robber Baron Integration (PLANNED)

- Research artifact schema with provenance IDs
- Promotion workflow in L9 validation
- Integration with [`production-risk-controls.md`](production-risk-controls)

---

## References

- Bailey et al. — backtest overfitting and research hygiene
- López de Prado — financial ML pipeline
- Companion: [`model-governance-validation.md`](model-governance-validation)
