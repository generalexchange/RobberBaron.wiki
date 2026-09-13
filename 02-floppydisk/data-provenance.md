# Data Provenance

> **Status:** Concept + **PLANNED** Floppydisk / Robber Baron lineage plumbing  
> **Brand:** Robber Baron

---

## Purpose

**Provenance** is the auditable story of where a number came from: source, transform, version, and clocks. Without it, research results cannot be disputed, reproduced, or trusted downstream.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Why lineage matters |
| **L2** | Planned provenance records |
| **L3** | What breaks when lineage is missing |

---

## 1. L1 — Intuition

A sharpe ratio with no parents is a rumor. Provenance turns rumors into arguments: you can point to Floppydisk version X, feature hash Y, model Z, and MC config W.

> **Callout:** Provenance is not bureaucracy. It is how professionals disagree productively.

---

## 2. L2 — Provenance graph (planned)

```mermaid
flowchart LR
  SRC[Vendor / venue source ids] --> FD[Floppydisk dataset version]
  FD --> CMS[CMS_key]
  CMS --> FEAT[Feature definition hash]
  FEAT --> MODEL[Model recipe id]
  MODEL --> FORE[Forecast object id]
  FORE --> STRAT[Strategy candidate id]
  STRAT --> MC[MC config + seed]
  MC --> RISK[Risk config]
  RISK --> VAL[Validation recipe]
  VAL --> SCORE[Score version]
  SCORE --> RR[Research result id]
```

### Minimum fields on a research result

| Field | Purpose |
|-------|---------|
| `floppydisk_version` | Data pin |
| `cms_policy_version` | Canonicalization policy |
| `feature_set_version` / hashes | Feature identity |
| `model_id` + training run id | Learner identity |
| `mc_seed` / `n_paths` | Simulation identity |
| `score_version` | Comparability |
| `code_version` | Transform identity |
| `content_hash` | Integrity |

Secrets and credentials never appear in provenance docs or git.

---

## 3. Provenance vs mere logging

| Logging | Provenance |
|---------|------------|
| “Job succeeded at 02:00” | “These outputs came from these inputs under these versions” |
| Operational | Epistemic |
| Ephemeral dashboards | Attached to artifacts |

---

## 4. L3 — Implications

| Missing link | Consequence |
|--------------|-------------|
| No Floppydisk version | Cannot replay after vendor restates |
| No feature hash | Train/serve skew undiagnosable |
| No MC seed | Non-reproducible tails |
| LLM-written numbers without cite | Boundary violation |

---

## 5. Related

- [data-versioning.md](02-floppydisk/data-versioning)  
- [data-quality.md](02-floppydisk/data-quality)  
- [point-in-time-data.md](02-floppydisk/point-in-time-data)  
