# Selection Bias

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`data-snooping.md`](14-backtesting/data-snooping), [`survivorship-bias.md`](14-backtesting/survivorship-bias), [`overfitting.md`](14-backtesting/overfitting)

---

## Simple View

**Selection bias** is choosing which assets, eras, models, or results to present *because* they look good—after seeing outcomes—without accounting for the selection process.

It is related to snooping and multiple testing, but centers on **which slice of reality enters the paper**.

> **WARNING**
> “We focus on the period where the idea is clearest” is often selection bias with a thesaurus.

---

## Practical View

### Forms in quant research

| Form | Example |
|------|---------|
| Era picking | Drop 2008 or COVID unless favorable |
| Asset picking | Keep the 5 tickers that worked |
| Model picking | Report only the winner of 200 fits |
| Metric picking | Switch from Sharpe to Calmar midstream |
| Narrative picking | Only publish successes |

### Defenses

- Pre-register universe and eras  
- Report failures and nulls in the registry  
- Multiplicity corrections ([`../07-financial-machine-learning/multiple-testing.md`](../07-financial-machine-learning/multiple-testing.md))  
- Holdout eras sealed ([`out-of-sample.md`](14-backtesting/out-of-sample))  
- Baselines fixed before search ([`../15-model-validation/baselines.md`](../15-model-validation/baselines.md))

> **RESEARCH NOTE**
> Selection bias is organizational as much as statistical: incentive to show wins. Robber Baron culture must reward honest nulls. See [`../15-model-validation/research-integrity.md`](../15-model-validation/research-integrity.md).

---

## Mathematical View

Suppose \(M\) candidate results \(X_1,\ldots,X_M\) are examined and only \(X_{(1)} = \max_i X_i\) is reported. Then \(\mathbb{E}[X_{(1)}]\) is not the expected performance of a pre-chosen rule. Haircuts / deflated Sharpe methodologies exist in the literature to adjust for selection; Robber Baron will adopt a **documented** policy (**PLANNED**), not a fake universal constant presented as physics.

---

## Robber Baron use case (PLANNED)

**Intent:** Experiment registry stores the search tree; strategy cards must reference trial counts.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`data-snooping.md`](14-backtesting/data-snooping)  
- [`../16-research/experiment-tracking.md`](../16-research/experiment-tracking.md)  

---

*Choosing the highlight reel is not the same as finding an edge.*
