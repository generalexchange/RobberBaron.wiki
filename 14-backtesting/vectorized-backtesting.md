# Vectorized Backtesting

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`event-driven-backtesting.md`](14-backtesting/event-driven-backtesting), [`lookahead-bias.md`](14-backtesting/lookahead-bias), [`execution-assumptions.md`](14-backtesting/execution-assumptions)

---

## Simple View

A **vectorized backtest** evaluates a strategy by aligning arrays of signals, prices, and holdings and computing returns with matrix/array operations. It is fast for screening and research iteration.

> **WARNING**
> Speed multiplies self-deception. Vectorized code that multiplies today’s signal by today’s close return is a classic lookahead trap unless the timing is explicitly justified.

Use vectorized methods as a **microscope for hypotheses**, not as a courtroom for final claims—unless timing and costs are made as rigorous as in an event engine.

---

## Practical View

### Typical pipeline

1. Build feature matrix \(X_{t,i}\) with strict lags.  
2. Produce signal / forecast array \(s_{t,i}\).  
3. Map to target weights \(w_{t,i}\) with constraints.  
4. Apply **next-period** (or explicitly delayed) returns.  
5. Subtract vectorized cost approximations.  
6. Aggregate portfolio P&L and risk series.

### Safe timing patterns

| Pattern | Meaning |
|---------|---------|
| Signal at \(t\), return \(t \to t+1\) | Common bar-close decision, next-bar open/close realization |
| Signal at \(t\), fill at \(t+\ell\) | Explicit latency \(\ell\) bars |
| Intraday decision, VWAP fill model | Requires declared VWAP definition |

### Unsafe patterns (common)

- Using \(r_t\) with signal that embeds close\(_{t}\) information without lag  
- Rescaling weights with full-sample volatility (look-ahead vol)  
- Ranking with future delisting knowledge ([`survivorship-bias.md`](14-backtesting/survivorship-bias))  
- “Costs = 0” as default  

### Role in Robber Baron (PLANNED)

| Use | Allowed? |
|-----|----------|
| Hypothesis triage | Yes, with timing checklist |
| Ablation of features | Yes |
| Promotion to verified research result | Only if protocol matches event/hybrid standards or is explicitly limited in claim language |

> **RESEARCH NOTE**
> Publish the timing diagram in the experiment card. If reviewers cannot see when the signal becomes knowable relative to the return used, reject the claim.

---

## Mathematical View

Let \(s_t \in \mathbb{R}^n\) be signals and \(R_{t+1} \in \mathbb{R}^n\) asset returns over \((t,t+1]\). A simple long-short construction:

\[
w_t = g(s_t),\qquad
r_{p,t+1} = w_t^\top R_{t+1} - c(w_t - w_{t-1}).
\]

The map \(g\) must be \(\mathcal{F}_t\)-measurable. If \(s_t = s(X_t)\) and \(X_t\) includes variables only available after \(t\), the estimator of \(\mathbb{E}[r_{p}]\) is biased upward under typical market conventions.

Vectorization is an implementation detail of computing \(\{r_{p,t}\}\); it does not change the measurability requirement.

---

## Robber Baron use case (PLANNED)

**Intent:** Provide a fast path for research notebooks with automated leakage linting (forbidden same-bar patterns). Final strategy cards still require cost stress and walk-forward. See [`../16-research/research-notebooks.md`](../16-research/research-notebooks.md).

**Implementation status:** **PLANNED**.

---

## Related pages

- [`transaction-costs.md`](14-backtesting/transaction-costs)  
- [`data-snooping.md`](14-backtesting/data-snooping)  
- [`../07-financial-machine-learning/leakage.md`](../07-financial-machine-learning/leakage.md)  

---

*Arrays are not absolution—timing still rules.*
