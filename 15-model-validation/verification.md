# Verification Tiers

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`verification-tests.md`](15-model-validation/verification-tests), [`validation-framework.md`](15-model-validation/validation-framework), [`../17-strategy-marketplace/verification.md`](../17-strategy-marketplace/verification.md)

---

## Simple View

Robber Baron assigns research artifacts a **verification tier** reflecting how much disciplined evidence backs them. Tiers measure **process integrity and evidence quality**.

> **IMPORTANT**
> **Verification ≠ guaranteed profit.**  
> Even **ROBBER BARON VERIFIED** means: *this artifact met Robber Baron’s published verification standards under a declared protocol.*  
> It does **not** mean: *this will make money in live markets.*

Misusing tier language as a profitability promise violates research integrity ([`research-integrity.md`](15-model-validation/research-integrity)).

---

## Practical View — Tier ladder

| Tier | Meaning (intent) | Typical evidence |
|------|------------------|------------------|
| **UNVERIFIED** | Raw or exploratory output; no gate passed | Notebook sketch, incomplete card |
| **TESTED** | Automated integrity + unit/golden tests pass; basic protocol present | Leakage lint, reproduce smoke, schema OK |
| **VALIDATED** | Statistical + economic batteries under walk-forward / OOS discipline; baselines; cards complete | Fold reports, cost stress, trial ledger |
| **ROBBER BARON VERIFIED** | Highest bar: nested validation, robustness/stress panels, independent reproducibility, review sign-off, sealed holdout or equivalent policy | Full archive + human review + marketplace-grade disclosure |

Exact automated checklists live in [`verification-tests.md`](15-model-validation/verification-tests) and will be versioned when implemented. **Do not invent fake pass-rate metrics here.**

```mermaid
flowchart LR
  U[UNVERIFIED] --> T[TESTED]
  T --> V[VALIDATED]
  V --> R[ROBBER BARON VERIFIED]
```

### Claim language by tier

| Tier | Allowed | Forbidden |
|------|---------|-----------|
| UNVERIFIED | “Exploratory hypothesis” | “Validated strategy” |
| TESTED | “Passed automated tests under protocol P” | “Proven edge” |
| VALIDATED | “Survived validation battery B on sample S” | “Guaranteed returns” |
| ROBBER BARON VERIFIED | “Met Robber Baron verification standard vX” | “Risk-free” / “will profit” |

### Demotion

Tiers are not permanent. Data revision, protocol drift, health regressions, or integrity findings can demote artifacts. See [`model-health.md`](15-model-validation/model-health).

> **WARNING**
> Marketplace surfaces must display the non-profitability disclaimer adjacent to tier badges. See [`../16-research/research-disclaimer.md`](../16-research/research-disclaimer.md).

---

## Mathematical View

A tier \(T\) is a label produced by a deterministic policy \(\mathcal{P}_v\) (version \(v\)) applied to evidence bundle \(E\):

\[
T = \mathcal{P}_v(E) \in \{\mathrm{U},\mathrm{T},\mathrm{V},\mathrm{RBV}\}.
\]

\(\mathcal{P}_v\) tests properties of protocols and empirical functionals—not the event \(\{\text{future wealth increases}\}\). Separating \(T\) from profitability is a design invariant.

---

## Robber Baron use case (PLANNED)

**Intent:** Registries and marketplace consume tiers; General.exchange (**EXTERNAL**) should not present unverified artifacts as scored research.

**Implementation status:** **PLANNED**. No badge engine in repo.

---

## Related pages

- [`strategy-score.md`](15-model-validation/strategy-score)  
- [`../14-backtesting/failure-modes.md`](../14-backtesting/failure-modes.md)  
- [`../00-overview/philosophy.md`](../00-overview/philosophy.md)  

---

*Badge the evidence—never badge the future.*
