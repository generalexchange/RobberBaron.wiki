# Out-of-Sample Evaluation

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`walk-forward.md`](14-backtesting/walk-forward), [`data-snooping.md`](14-backtesting/data-snooping), [`../15-model-validation/statistical-validation.md`](../15-model-validation/statistical-validation.md)

---

## Simple View

**Out-of-sample (OOS)** evaluation means measuring performance on data that did not influence model selection, feature choices, or protocol tweaks. Walk-forward is one structured OOS method; sealed holdout eras are another.

> **WARNING**
> If the holdout influenced any decision—including “let’s try one more feature”—it is no longer holdout.

---

## Practical View

### Patterns

| Pattern | Role |
|---------|------|
| Internal validation | Tuning inside train via nested folds |
| Walk-forward test windows | Rolling OOS |
| Sealed vault era | Rare, high-stakes evaluation |
| Paper post-period | After research freeze (still not live proof) |

### Vault rules (intent)

- Access logged  
- Single-shot or budgeted peeks  
- Protocol frozen before open  
- Results archived regardless of outcome  

> **RESEARCH NOTE**
> OOS success is necessary for trust, not sufficient for profitability. Markets change after the vault date too.

### Claim language

| Claim | Requires |
|-------|----------|
| “OOS under protocol P” | Documented freeze + metrics |
| “Validated” | See verification tiers |
| “Will profit” | **Never** from OOS alone |

---

## Mathematical View

Partition sample into development \(\mathcal{D}_{\mathrm{dev}}\) and holdout \(\mathcal{D}_{\mathrm{oos}}\) with temporal separation and embargo. Selection \(\hat\pi = \mathcal{S}(\mathcal{D}_{\mathrm{dev}})\). Report \(\Phi(\hat\pi; \mathcal{D}_{\mathrm{oos}})\).

If \(\mathcal{S}\) peeked at \(\mathcal{D}_{\mathrm{oos}}\), the estimator is biased. Formal validity of confidence intervals further requires accounting for dependence and selection—see [`../15-model-validation/statistical-significance.md`](../15-model-validation/statistical-significance.md).

---

## Robber Baron use case (PLANNED)

**Intent:** Higher verification tiers require sealed or nested OOS evidence plus economic validation.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`../15-model-validation/verification.md`](../15-model-validation/verification.md)  
- [`../16-research/experiment-design.md`](../16-research/experiment-design.md)  

---

*Out-of-sample means out of your decisions—not merely out of your chart.*
