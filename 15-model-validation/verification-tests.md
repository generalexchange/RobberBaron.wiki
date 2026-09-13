# Verification Tests

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`verification.md`](15-model-validation/verification), [`quantitative-research-checklist.md`](15-model-validation/quantitative-research-checklist), [`numerical-accuracy.md`](15-model-validation/numerical-accuracy)

---

## Simple View

**Verification tests** are the concrete batteries that feed tier assignment. This document describes *families* of tests. Exact thresholds and pass criteria will be versioned in software policy when code exists—**no fake numeric cutoffs are presented as eternal law here**.

---

## Practical View — Test families by tier

### UNVERIFIED → TESTED

| Family | Intent |
|--------|--------|
| Schema | Config / card fields present |
| Leakage lint | Forbidden timing patterns |
| PIT markers | Dataset ids declared |
| Smoke reproduce | Rerun digests within ε |
| Determinism | Seed honored when required |
| Non-claim text | Disclaimer present |

### TESTED → VALIDATED

| Family | Intent |
|--------|--------|
| Walk-forward / OOS | Time-respecting evaluation present |
| Baselines | At least one transparent baseline compared |
| Statistical battery | Pre-registered metrics computed with uncertainty |
| Economic battery | Costs/liquidity stress envelope |
| Trial ledger | Search budget declared |
| Card completeness | Model/strategy/experiment cards filled |

### VALIDATED → ROBBER BARON VERIFIED

| Family | Intent |
|--------|--------|
| Nested selection | Hyperparam selection not on final test |
| Robustness panel | Pre-declared perturbations |
| Stress catalog | Versioned stresses run & reported |
| Independent reproduce | Second environment or CI golden |
| Sealed holdout / vault | Per policy |
| Human review | Integrity checklist signed |
| Health monitors | Initial monitoring plan attached |

> **IMPORTANT**
> Passing tests upgrades *trust in process*, not *expected PnL*.

### Continuous tests (any tier)

- Data revision mismatch detection  
- Dependency vulnerability / secret scans (see [`../26-policies/security-and-secrets.md`](../26-policies/security-and-secrets.md))  
- Numeric invariant checks  

---

## Mathematical View

Each test is a predicate \(g_j(E)\in\{0,1\}\) (or graded score later). Tier policy requires subsets of predicates. Policies \(\mathcal{P}_v\) are monotone in evidence quality by design: removing evidence must not raise tier.

---

## Robber Baron use case (PLANNED)

**Intent:** CI executes applicable families; human review tasks for RBV.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`research-integrity.md`](15-model-validation/research-integrity)  
- [`../16-research/experiment-registry.md`](../16-research/experiment-registry.md)  

---

*Test what you claim—claim only what you tested.*
