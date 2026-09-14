# Probability of Backtest Overfitting (PBO)

> **Status:** RESEARCH / CONCEPTUAL  
> **Implementation status:** **PLANNED**  
> **Brand:** Robber Baron  
> **Cross-links:** [`backtest-overfitting-overview.md`](backtest-overfitting-overview), [`deflated-sharpe-ratio.md`](deflated-sharpe-ratio), [`whites-reality-check.md`](whites-reality-check), [`overfitting.md`](overfitting)

---

## Executive Summary

**Probability of Backtest Overfitting (PBO)**, developed in the **Bailey / López de Prado** line of work on backtest overfitting, estimates the chance that the **best in-sample (IS) strategy** will **underperform** out-of-sample (OOS) relative to the **median** of the candidate menu. PBO uses **combinatorial splits** of the data to simulate many IS/OOS partitions without claiming a closed-form test for every performance metric.

PBO is a **diagnostic for research humility**: high PBO means your selection process likely **overfit noise**. It complements bootstrap tests (White, Hansen SPA) and analytical Sharpe haircuts (Deflated Sharpe).

> **CONCEPTUAL**  
> Cite Bailey & López de Prado **conceptually** as primary literature anchors. Robber Baron does **not** assert any specific PBO implementation is validated in-repo. No fake PBO scores appear in this documentation.

---

## Why PBO Exists

Traditional backtests report **one** IS equity curve for the **winner**. Questions left unanswered:

1. Would a different IS/OOS split crown a **different** winner?
2. Is the IS winner typically **below median** OOS?
3. How does probability of rank reversal scale with **\(M\)** strategies?

PBO operationalizes: **If IS selection is unstable under resampling, do not trust IS ranking.**

See also: [`data-snooping.md`](data-snooping), [`selection-bias.md`](selection-bias).

---

## Conceptual Procedure (Combinatorial Symmetry)

Given \(T\) observations and \(M\) strategy return series (or performance vectors):

1. **Partition** time into IS and OOS subsets using **combinatorial splits** (e.g., half-sample combinations, symmetric cross-validation schemes described in the primary literature).
2. For each split \(s\):
   - Rank strategies by IS performance → identify IS winner \(w_s\).
   - Record OOS rank or performance of \(w_s\) relative to all \(M\).
3. **PBO estimate** ≈ fraction of splits where IS winner is **OOS underperformer** (e.g., below median OOS performance).

High PBO → selection process is **fragile**.

```mermaid
flowchart LR
  DATA[Return matrix T x M] --> SPLITS[Combinatorial IS/OOS splits]
  SPLITS --> WIN[Pick IS max per split]
  WIN --> OOS[Measure OOS rank of winner]
  OOS --> PBO[Fraction of bad OOS outcomes]
```

---

## Formal Intuition (Notation)

Let \(\Pi_s\) be a partition of \(\{1,\ldots,T\}\) into IS\(_s\) and OOS\(_s\).

For strategy \(j\), IS performance \(R_j(\text{IS}_s)\), OOS \(R_j(\text{OOS}_s)\).

IS winner:

$$
w_s = \arg\max_j R_j(\text{IS}_s)
$$

Define indicator:

$$
I_s = \mathbf{1}\left\{ R_{w_s}(\text{OOS}_s) < \text{median}_j R_j(\text{OOS}_s) \right\}
$$

$$
\widehat{\text{PBO}} = \frac{1}{|\mathcal{S}|}\sum_{s \in \mathcal{S}} I_s
$$

Exact definitions vary by implementation choice in the literature—Robber Baron will **pin the definition in code config** when built (**PLANNED**).

---

## Relationship to Other §49 Methods

| Method | Question | Output |
|--------|----------|--------|
| **PBO** | Does IS winner fail OOS often under splits? | Probability in \([0,1]\) |
| **Deflated Sharpe** | What is Sharpe after trial count haircut? | Adjusted statistic |
| **White RC** | Is max performance significant vs. null? | p-value |
| **Hansen SPA** | Is best model better than benchmark? | p-value |
| **Walk-forward** | Fixed rolling protocol | OOS curve |

PBO is **structural** about **rank reversal**; bootstrap tests are **inferential** about **max statistics**. Use together—[`backtest-overfitting-overview.md`](backtest-overfitting-overview).

---

## Assumptions & Caveats

1. **Split scheme** must respect **time ordering** if strategies use overlapping labels—random i.i.d. row splits are **invalid** for most finance panels.
2. **Performance metric** choice (Sharpe, mean return, CAGR) changes PBO—pre-register metric.
3. **Correlation** among strategies reduces effective \(M\).
4. **Small \(T\)** → few splits, noisy PBO.
5. PBO does **not** detect **lookahead** or **survivorship**—those are separate bias classes ([`lookahead-bias.md`](lookahead-bias), [`survivorship-bias.md`](survivorship-bias)).

> **WARNING**  
> Running PBO on the same data used to **design** features without purging is still contaminated.

---

## Failure Modes

| Failure | Description |
|---------|-------------|
| **Split leakage** | OOS fold includes information from IS feature fit |
| **Metric instability** | Sharpe winner flips due to tiny variance |
| **Unreported variants** | True \(M\) is 10× reported menu |
| **PBO-only approval** | Ignoring economic costs and regime stability |
| **Combinatorial explosion** | Exact enumeration infeasible; Monte Carlo split sampling adds variance |

---

## Interpretation Guide (PLANNED Policy)

| PBO range | Research stance (conceptual) |
|-----------|------------------------------|
| Low | IS selection somewhat stable under splits—**still not proof** |
| Moderate | Caution; require holdout vault confirmation |
| High | Treat IS winner as **exploratory**; demote verification tier |

Robber Baron will **not** auto-deploy at any PBO threshold without human review (**PLANNED**).

---

## Robber Baron Integration (PLANNED)

| Component | Role |
|-----------|------|
| **Strategy tournament archive** | Store full return matrix + split config |
| **Integrity gate** | PBO computed on evaluation eras post walk-forward |
| **Reporting** | Display PBO alongside Deflated Sharpe and SPA p-value |
| **Narrative constraints** | Research summaries must mention PBO when citing IS winners |

**Implementation status:** **PLANNED**. No PBO calculator ships today.

---

## Practical Workflow Sketch

1. Pre-register \(M\) strategies and performance functional.
2. Build **purged** IS/OOS split family respecting horizon ([`../07-financial-machine-learning/purged-cv.md`](07-financial-machine-learning/purged-cv)).
3. Compute \(\widehat{\text{PBO}}\) with documented split sampler + seed.
4. If high, run **holdout vault** on sealed era ([`out-of-sample.md`](out-of-sample)).
5. Archive all artifacts for dispute resolution.

---

## Related Pages

- [`backtest-overfitting-overview.md`](backtest-overfitting-overview)  
- [`deflated-sharpe-ratio.md`](deflated-sharpe-ratio)  
- [`whites-reality-check.md`](whites-reality-check)  
- [`hansen-spa-test.md`](hansen-spa-test)  
- [`../07-financial-machine-learning/multiple-testing.md`](07-financial-machine-learning/multiple-testing)  
- [`../15-model-validation/research-integrity.md`](15-model-validation/research-integrity)  

---

## References

- Bailey, D. H., López de Prado, M., & Borwein, J. (2014). Pseudo-mathematics and financial charlatanism. *Notices of the AMS* (conceptual critique of backtest abuse).
- Bailey, D. H., & López de Prado, M. (2014). The deflated Sharpe ratio. *Journal of Portfolio Management* — [`deflated-sharpe-ratio.md`](deflated-sharpe-ratio).
- López de Prado, M. (2018). *Advances in Financial Machine Learning*. Wiley. (TEXTBOOK — PBO, CSCV, meta-labeling; cite as methodology reference, not endorsement of every claim).
- White, H. (2000). Reality Check — [`whites-reality-check.md`](whites-reality-check).

---

## Status Block

| Field | Value |
|-------|-------|
| Brand | Robber Baron |
| Knowledge status | RESEARCH |
| Software status | PLANNED |
| Empirical PBO tables in docs | Forbidden (no fabricated scores) |

---

*PBO measures how often your champion was a paper tiger under honest resampling—not whether markets owe you money.*
