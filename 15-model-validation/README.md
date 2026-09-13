# Model Validation Documentation Index

**Section:** `docs/15-model-validation/`  
**Product:** Robber Baron  
**Audience:** Researchers and future reviewers assessing forecasts, strategies, and research results.

> **Status:** RESEARCH / PLANNED. No validation harness code exists in this repository yet.  
> **Brand:** Robber Baron  
> **Companions:** [`../14-backtesting/`](../14-backtesting/), [`../00-overview/philosophy.md`](../00-overview/philosophy.md), [`../16-research/`](../16-research/)

---

## Purpose

Validation is the filter between **raw computation** and **research claims**. Robber Baron treats model output as a hypothesis until it survives integrity, statistical, and economic checks.

> **IMPORTANT**
> **Verification ≠ profitability.** A high verification tier means the *process and evidence* met published standards—not that future trading profits are guaranteed.

---

## Document Map

| Document | Role |
|----------|------|
| [validation-framework.md](15-model-validation/validation-framework) | End-to-end validation architecture |
| [statistical-validation.md](15-model-validation/statistical-validation) | Statistical tests & metrics discipline |
| [economic-validation.md](15-model-validation/economic-validation) | Costs, capacity, decision relevance |
| [robustness.md](15-model-validation/robustness) | Stability under perturbation |
| [sensitivity.md](15-model-validation/sensitivity) | Parameter & assumption sensitivity |
| [reproducibility.md](15-model-validation/reproducibility) | Rerun equality & archives |
| [calibration.md](15-model-validation/calibration) | Probabilistic forecast calibration |
| [stress-testing.md](15-model-validation/stress-testing) | Adverse scenarios |
| [model-comparison.md](15-model-validation/model-comparison) | Comparing candidates fairly |
| [statistical-significance.md](15-model-validation/statistical-significance) | Significance without theater |
| [numerical-accuracy.md](15-model-validation/numerical-accuracy) | Numerics & determinism checks |
| [verification.md](15-model-validation/verification) | Tiers: UNVERIFIED→…→ROBBER BARON VERIFIED |
| [verification-tests.md](15-model-validation/verification-tests) | Concrete test families per tier |
| [model-health.md](15-model-validation/model-health) | Ongoing health signals |
| [model-card-template.md](15-model-validation/model-card-template) | Model documentation template |
| [strategy-card-template.md](15-model-validation/strategy-card-template) | Strategy documentation template |
| [experiment-card-template.md](15-model-validation/experiment-card-template) | Experiment documentation template |
| [research-integrity.md](15-model-validation/research-integrity) | Ethics & anti-self-deception |
| [quantitative-research-checklist.md](15-model-validation/quantitative-research-checklist) | Pre-submit checklist |
| [baselines.md](15-model-validation/baselines) | Mandatory baselines |
| [model-complexity.md](15-model-validation/model-complexity) | Capacity & Occam pressure |
| [uncertainty.md](15-model-validation/uncertainty) | Aleatoric vs epistemic |
| [confidence.md](15-model-validation/confidence) | What confidence statements mean |
| [strategy-score.md](15-model-validation/strategy-score) | Scoring without fake precision |
| [research-output.md](15-model-validation/research-output) | ResearchResult artifact shape |

---

## Related

- [`../14-backtesting/failure-modes.md`](../14-backtesting/failure-modes.md)  
- [`../17-strategy-marketplace/verification.md`](../17-strategy-marketplace/verification.md)  
- [`../01-architecture/adr/ADR-010-walk-forward-validation.md`](../01-architecture/adr/ADR-010-walk-forward-validation.md)  

---

*Robber Baron validation — earn the claim; never sell certainty.*
