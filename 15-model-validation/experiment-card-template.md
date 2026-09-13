# Experiment Card Template

> **Status:** RESEARCH / PLANNED. Template for future artifacts. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../16-research/experiment-design.md`](../16-research/experiment-design.md), [`../16-research/experiment-registry.md`](../16-research/experiment-registry.md), [`research-integrity.md`](15-model-validation/research-integrity)

---

## Simple View

An **experiment card** captures the hypothesis, protocol, search budget, results, and decision (accept / reject / park / revise) for a single research unit.

---

## Practical View — Template fields

```text
# Experiment Card — {title}

## Identity
- experiment_id / parent lineage
- status: running | completed | aborted
- timestamps

## Hypothesis
- statement
- falsifier
- economic intuition
- scope / non-goals

## Protocol
- data snapshots (PIT)
- features / model class
- train-validation-test / walk-forward recipe
- metrics primary + secondary
- cost / execution assumption ids
- stop rules / compute budget

## Baselines
- list with refs

## Search & multiplicity
- trial_count planned / actual
- selection rule

## Execution
- runner env / hardware class
- seeds
- code commit / config hash

## Results
- summary tables (honest)
- uncertainty
- ablations
- failures / nulls

## Validation verdict
- gates passed/failed
- proposed tier (if any)

## Decision
- accept | reject | park | revise
- rationale
- next actions

## Integrity attestation
- no holdout peek? 
- protocol frozen before confirmatory run?
- reviewer sign-off
```

> **RESEARCH NOTE**
> Rejected experiments deserve cards too—otherwise the registry lies by omission.

---

## Related pages

- [`quantitative-research-checklist.md`](15-model-validation/quantitative-research-checklist)  
- [`../16-research/research-lineage.md`](../16-research/research-lineage.md)  

---

*One hypothesis, one protocol, one card.*
