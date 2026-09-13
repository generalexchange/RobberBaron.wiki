# Overfitting (Backtesting Context)

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../07-financial-machine-learning/overfitting.md`](../07-financial-machine-learning/overfitting.md), [`data-snooping.md`](14-backtesting/data-snooping), [`failure-modes.md`](14-backtesting/failure-modes)

---

## Simple View

In backtesting, **overfitting** means the decision rule has been tuned so tightly to idiosyncrasies of the historical sample (or to leakage) that apparent performance will not generalize.

The equity curve becomes a sculpture of the past.

> **IMPORTANT**
> This page focuses on *simulation* overfitting. Broader ML overfitting is covered in [`../07-financial-machine-learning/overfitting.md`](../07-financial-machine-learning/overfitting.md).

---

## Practical View

### Backtest-specific overfitting knobs

- Entry/exit thresholds  
- Lookback windows  
- Universe filters  
- Rebalance calendars  
- Cost assumptions chosen post hoc  
- Start/end dates  

### Symptoms

- Performance cliffs when parameters shift slightly  
- Edge concentrated in few trades or few names  
- Walk-forward collapses after nested search  
- “Works” only with zero costs  

### Defenses

- Nested walk-forward ([`walk-forward.md`](14-backtesting/walk-forward))  
- Parameter stability plots  
- Complexity penalties ([`../15-model-validation/model-complexity.md`](../15-model-validation/model-complexity.md))  
- Economic friction stress  
- Baselines that are hard to beat honestly  

> **WARNING**
> Adding more parameters to “fit regimes” without a regime model is often overfitting with a story.

---

## Mathematical View

Let \(\mathcal{H}\) be the hypothesis class of strategies. Empirical objective \(\hat R_n(\pi)\) versus true \(R(\pi)\). With selection \(\hat\pi = \arg\max_{\pi\in\mathcal{H}} \hat R_n(\pi)\),

\[
\mathbb{E}[R(\hat\pi)] \le \mathbb{E}[\hat R_n(\hat\pi)] - \mathrm{penalty}(n, \mathrm{capacity}(\mathcal{H}), M),
\]

where \(M\) counts search multiplicity. Robber Baron will implement documented haircuts (**PLANNED**), not advertise a single magic number as universal truth.

---

## Robber Baron use case (PLANNED)

**Intent:** Strategy score incorporates complexity and search burden; high backtest Sharpe alone cannot reach high verification tiers. See [`../15-model-validation/strategy-score.md`](../15-model-validation/strategy-score.md).

**Implementation status:** **PLANNED**.

---

## Related pages

- [`selection-bias.md`](14-backtesting/selection-bias)  
- [`../15-model-validation/robustness.md`](../15-model-validation/robustness.md)  

---

*If it only works at one knob setting, it doesn’t work.*
