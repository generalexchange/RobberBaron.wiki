# Model Governance and Validation

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`../15-model-validation/verification.md`](15-model-validation/verification), [`institutional-research-lifecycle.md`](institutional-research-lifecycle), [`../27-institutional-quant/data-lineage.md`](27-institutional-quant/data-lineage)

---

## Executive Summary

**Model risk management** requires an inventory of models, materiality tiers, independent validation, **challenger models**, change control, and ongoing monitoring. Regulators treat models broadly — including ML systems and third-party vendor tools.

> **EXTERNAL — Regulatory context**  
> U.S. banking agencies issued revised **model risk management** guidance in **2026**, superseding SR 11-7 with a risk-based framework emphasizing proportionality to model materiality and firm complexity. See [Federal Reserve — Supervisory Guidance on Model Risk Management](https://www.federalreserve.gov/frrs/guidance/supervisory-guidance-on-model-risk-management.htm) (**EXTERNAL**, jurisdictional).

> **CONCEPTUAL**  
> Validation cannot prove a model "correct"; it quantifies limitations and documents acceptable use.

---

## Model Inventory

Each model record should include:

| Field | Purpose |
|-------|---------|
| Model ID | Unique identifier |
| Owner | Business + technical owner |
| Use case | Decision supported |
| Inputs / outputs | Data contract |
| Materiality tier | Tier 1 / 2 / 3 |
| Validation status | Initial / periodic / expired |
| Limitations | Known failure modes |
| Change history | Version log |

```mermaid
flowchart TB
  INV[Model inventory] --> MAT[Materiality tier]
  MAT --> VAL[Independent validation]
  VAL --> CHAL[Challenger model]
  CHAL --> APP[Approval gate]
  APP --> PROD[Production use]
  PROD --> MON[Ongoing monitoring]
  MON --> RET[Retirement or recalibration]
```

---

## Materiality Tiers (Illustrative)

| Tier | Examples | Validation depth |
|------|----------|------------------|
| **1** | VaR/ES, pricing, capital | Full validation + annual review |
| **2** | Risk reporting, ALM tools | Targeted validation |
| **3** | Exploratory analytics | Lightweight review |

Exact tiering is **firm-specific** and **jurisdiction-dependent**.

---

## Validation Components

1. **Conceptual soundness** — theory, assumptions, alternatives
2. **Process verification** — implementation matches spec
3. **Outcome analysis** — backtesting, benchmarking, sensitivity
4. **Stress testing** — extreme inputs
5. **Ongoing monitoring** — drift, performance degradation

---

## Challenger Models

A **challenger** is an independently designed alternative:

$$
\text{Gap}_t = y_t^{\text{prod}} - y_t^{\text{challenger}}
$$

Monitor $| \text{Gap}_t |$ distribution; investigate structural breaks.

Challengers are **not** automatic replacements — they expose model risk.

---

## SR 11-7 Successor (2026) — Summary Points

> **EXTERNAL** — high-level only; consult primary source for compliance.

- Risk-based approach proportional to model risk
- Expanded scope clarity for AI/ML and vendor models
- Emphasis on **effective challenge** and governance
- Documentation and board/senior management oversight expectations

Robber Baron documents **educational** alignment for planned governance features — not regulatory advice.

---

## Failure Modes

- **Validation theater** — checklist without challenge
- **Scope creep** — model used outside validated use case
- **Vendor black box** — no access to internals
- **Stale validation** — model changed post-approval
- **Concentration** — single model for critical function

---

## Robber Baron Integration (PLANNED)

- Model card template linked to research artifacts
- Validation tier tags on every published strategy
- Challenger slot in L9 validation pipeline

---

## References

- Federal Reserve model risk guidance 2026 (**EXTERNAL**)
- OCC 2011-12 / SR 11-7 historical context
- Companion: [`../15-model-validation/`](15-model-validation/)
