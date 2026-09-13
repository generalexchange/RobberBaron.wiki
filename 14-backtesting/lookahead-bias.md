# Lookahead Bias

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`survivorship-bias.md`](14-backtesting/survivorship-bias), [`../07-financial-machine-learning/leakage.md`](../07-financial-machine-learning/leakage.md), [`../02-floppydisk/point-in-time-data.md`](../02-floppydisk/point-in-time-data.md)

---

## Simple View

**Lookahead bias** is using information in a decision that was not yet knowable at decision time—restated fundamentals, future revises, same-bar closes, tomorrow’s labels, or corrected tapes applied as if live.

It is the most common way a backtest becomes fiction.

> **WARNING**
> If your feature “knew” the future by even one bar, your Sharpe is partly a theft from tomorrow.

---

## Practical View

### Frequent lookahead channels

| Channel | Example |
|---------|---------|
| Timing | Signal uses close\(_{t}\), return also close\(_{t}\) |
| Fundamentals | Using filed values as of period end, not report date |
| Corporate actions | Applying split-adjusted history incorrectly for decisions |
| Labels | Triple-barrier labels leaking future path into features |
| Universe | Membership known only after reconstitution |
| Volatility | Full-sample σ used to size historical trades |
| Options | Using settlement that wasn’t fixed yet |

### Defenses (PLANNED)

- Point-in-time data contracts from Floppydisk  
- Automated lag audits in feature pipelines  
- Embargo / purge in CV ([`../07-financial-machine-learning/embargo.md`](../07-financial-machine-learning/embargo.md))  
- Event-driven clocks for contentious claims  
- Human review prompts on experiment cards  

> **RESEARCH NOTE**
> “We used adjusted prices” is not the same as “we used point-in-time raw + corporate-action events correctly.”

---

## Mathematical View

Let true information set at decision time be \(\mathcal{I}_t\). Lookahead means the implemented policy uses \(\tilde{\mathcal{I}}_t \not\subseteq \mathcal{I}_t\), typically \(\tilde{\mathcal{I}}_t\) contains random variables measurable only w.r.t. \(\mathcal{I}_{t+\delta}\), \(\delta>0\).

Then estimated performance \(\hat\Phi\) satisfies, under many market dynamics,

\[
\mathbb{E}[\hat\Phi(\pi(\tilde{\mathcal{I}}))] > \mathbb{E}[\Phi(\pi(\mathcal{I}))]
\]

—an upward bias, not a statistical fluke.

---

## Robber Baron use case (PLANNED)

**Intent:** Leakage linters + PIT enforcement are gates before validation badges. See [`../15-model-validation/verification.md`](../15-model-validation/verification.md).

**Implementation status:** **PLANNED**.

---

## Related pages

- [`selection-bias.md`](14-backtesting/selection-bias)  
- [`failure-modes.md`](14-backtesting/failure-modes)  
- [`../01-architecture/adr/ADR-009-point-in-time-data.md`](../01-architecture/adr/ADR-009-point-in-time-data.md)  

---

*Tomorrow’s newspaper is not a feature.*
