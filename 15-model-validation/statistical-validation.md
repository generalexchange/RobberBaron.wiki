# Statistical Validation

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`statistical-significance.md`](15-model-validation/statistical-significance), [`calibration.md`](15-model-validation/calibration), [`baselines.md`](15-model-validation/baselines)

---

## Simple View

**Statistical validation** asks whether observed performance or forecast skill is plausible as more than sampling noise—or more than a transparent baseline—*under the protocol used*.

It does not prove economic edge by itself.

> **RESEARCH NOTE**
> A significant t-stat on gross returns with zero costs is often a significant fiction.

---

## Practical View

### Forecast tasks

- Proper scoring rules (log score, CRPS, Brier)  
- Calibration diagrams / reliability  
- Sharpness vs calibration tradeoff  
- Skill vs baselines (climatology, martingale, simple AR)

### Strategy / PnL tasks

- Risk-adjusted metrics with dependence-aware inference  
- Drawdown and tail functionals  
- Fold-wise distributions from walk-forward  
- Multiple-testing adjustments when many candidates exist  

### Guardrails

- Pre-register primary metric  
- Report uncertainty, not point idolatry  
- No fake universal “good Sharpe” thresholds in docs  

> **WARNING**
> p-hacking is statistical validation’s shadow. Ledger the tests.

---

## Mathematical View

For forecasts \(\hat F_t\) of \(Y_{t+h}\), expected score \(S(\hat F, Y)\). Skill relative to baseline \(F_b\):

\[
\mathrm{Skill} = 1 - \frac{\mathbb{E}[S(\hat F, Y)]}{\mathbb{E}[S(F_b, Y)]}
\]

(for scores oriented so lower is better). Inference must respect serial dependence (HAC, block bootstrap, etc.—chosen and versioned when implemented).

---

## Robber Baron use case (PLANNED)

**Intent:** Statistical battery is mandatory for mid+ verification tiers; configuration versioned.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`economic-validation.md`](15-model-validation/economic-validation)  
- [`../04-statistics/hypothesis-testing.md`](../04-statistics/hypothesis-testing.md)  
- [`../07-financial-machine-learning/probability-forecasting.md`](../07-financial-machine-learning/probability-forecasting.md)  

---

*Significance without a baseline is a lonely number.*
