# MLflow

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** Apache-2.0 (commonly stated) — **verify before vendoring**  
> **Stack position:** Optional experiment tracking / research ops

---

## Simple View

MLflow is an open-source platform for **experiment tracking, packaging, and model registry** workflows. Even before Robber Baron has an engine, its *ideas*—params, metrics, artifacts, run IDs—should shape how research claims are archived.

> **IMPORTANT**
> Tracking is not validation. A beautifully logged bad experiment is still bad.

---

## Purpose

MLflow (Databricks-originated open source; cite current docs for governance) provides:

- Tracking of parameters, metrics, tags, and artifacts
- Project/reproducibility helpers
- Model packaging formats
- Optional registry concepts for promotion stages

Role in RB: **research ops substrate** for forecast experiments, MC configs, and backtest artifacts (**PLANNED**).

---

## Strength

| Strength | Robber Baron angle |
|----------|-------------------|
| Run lineage | Who ran what on which data version |
| Artifact store | Models, plots, config dumps |
| Apache-2.0 | Generally friendly (verify) |
| Language-agnostic habits | Python-first but concept-portable |
| Community patterns | Familiar to many ML engineers |

---

## Weakness

| Weakness | Risk |
|----------|------|
| Ops overhead | Server/backend choices, permissions |
| Metric misuse | Logging Sharpe without protocol notes |
| Registry theater | “Production” stage without gates |
| Incomplete finance metadata | Need custom tags for PIT/data versions |
| Not a backtester | Does not enforce leakage rules |

> **NOTE**
> Custom tags should include: data as-of version, feature set id, split definition id, RNG seeds, cost model id, and claim stage (hypothesis vs provisionally validated).

---

## License (careful)

- **Commonly cited:** Apache-2.0.
- Retain NOTICE; verify pin.
- See [license-analysis.md](22-open-source/license-analysis).

---

## Three levels of use

### Level 1 — Simple

Local file-backed tracking for notebook experiments; mandatory `log_param` for seeds and dataset paths.

### Level 2 — Practical

- Standardize tag taxonomy across Robber Baron research.
- Store forecast distribution summaries and validation reports as artifacts.
- Deny “results” without run IDs in review culture.

### Level 3 — Deep

- Model registry gates tied to ADR-010 validation checklists.
- Compare runs with identical protocols only.
- Integrate Optuna study IDs as parent/child runs.

---

## Architecture lessons

1. **Provenance is first-class** (rhymes with Floppydisk data provenance themes).
2. **Separate tracking from execution venues** (General.exchange remains EXTERNAL).
3. **GS Quant packaging hygiene lesson:** declare dependencies honestly; MLflow `conda.yaml`/`pip` envs similarly fight “works on my laptop.”
4. **Artifacts > screenshots.**

---

## Robber Baron integration potential

| Area | Potential |
|------|-----------|
| Experiment tracking | Optional high |
| Model registry | Optional later |
| Mandatory day-one | Not required, but habits are |

---

## What NOT to duplicate

- Homegrown run databases without strong reason
- Spreadsheet-only metric logs as the long-term system of record

---

## Relevance

**High for process**, even when the tool itself is optional.

Related: [optuna.md](22-open-source/optuna), [`../16-validation/`](../16-validation/), [`../19-developer/`](../19-developer/).

---

## References (pointers)

- MLflow documentation (OFFICIAL-DOCUMENTATION).
- Cite Databricks/MLflow project materials with version when making specific feature claims.
