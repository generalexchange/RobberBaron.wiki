# Model Card Template

> **Status:** RESEARCH / PLANNED. Template for future artifacts. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`strategy-card-template.md`](15-model-validation/strategy-card-template), [`experiment-card-template.md`](15-model-validation/experiment-card-template), [`verification.md`](15-model-validation/verification)

---

## Simple View

A **model card** documents what a model is, what it predicts, under what assumptions, with what evidence—and what it must not be claimed to be.

---

## Practical View — Template fields

```text
# Model Card — {name}

## Identity
- model_id / version
- owners / reviewers
- created / updated
- verification_tier  # UNVERIFIED | TESTED | VALIDATED | ROBBER BARON VERIFIED
- disclaimer_ref     # link research-disclaimer

## Intended use
- prediction target Y_{t+h} (definition)
- horizon(s), universe, asset classes
- in-scope decisions
- out-of-scope / non-goals
- NOT a profitability guarantee

## Data
- snapshot / PIT sources (Floppydisk refs when available)
- feature families
- known limitations / gaps

## Model
- class / architecture summary
- training procedure summary
- hyperparameters (or pointer)
- complexity notes

## Validation evidence
- protocol ids
- baselines
- metrics with uncertainty (no vanity singles)
- calibration (if probabilistic)
- failure cases observed

## Uncertainty
- aleatoric / epistemic notes
- when NOT to trust

## Operational
- inference requirements
- health monitors
- demotion criteria

## Provenance
- code commit, config hash, seeds
- experiment_ids

## Changelog
- ...
```

> **IMPORTANT**
> Empty “validation evidence” ⇒ tier must remain UNVERIFIED.

---

## Mathematical View

The card is metadata \(M\) such that consumers can reconstruct the claim \((\hat F, \mathcal{I}, P)\) without hidden steps.

---

## Related pages

- [`research-output.md`](15-model-validation/research-output)  
- [`../17-strategy-marketplace/model-registry.md`](../17-strategy-marketplace/model-registry.md)  

---

*If it isn’t on the card, it isn’t part of the claim.*
