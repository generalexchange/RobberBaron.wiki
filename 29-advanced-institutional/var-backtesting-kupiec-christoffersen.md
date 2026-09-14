# VaR Backtesting — Kupiec and Christoffersen Tests

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`../12-risk/var.md`](12-risk/var), [`../15-model-validation/robustness.md`](15-model-validation/robustness), [`model-governance-validation.md`](model-governance-validation)

---

## Executive Summary

**VaR backtesting** compares ex ante VaR forecasts to realized losses. The **Kupiec (199UF)** test checks **unconditional coverage** (violation rate). The **Christoffersen** test adds **independence** of violations — clustering indicates serial failure. Neither test validates economic optimality of VaR as a risk measure.

> **CONCEPTUAL**  
> ES backtesting is harder (joint tests, elicitability nuances). See [`../12-risk/expected-shortfall.md`](12-risk/expected-shortfall).

---

## Violation Indicator

For confidence level $1 - \alpha$, day $t$:

$$
I_t = \mathbf{1}_{L_t > \text{VaR}_\alpha(t-1)}
$$

where $L_t$ is realized loss (sign convention documented).

Expected violation rate under correct model: $\alpha$.

---

## Kupiec Unconditional Coverage

Over $T$ days, $x = \sum_t I_t$ violations:

$$
LR_{\text{UC}} = -2 \ln \left[ \frac{(1-\alpha)^{T-x} \alpha^x}{(1 - x/T)^{T-x} (x/T)^x} \right]
$$

Under $H_0$ (correct coverage), $LR_{\text{UC}} \sim \chi^2(1)$ asymptotically.

**Interpretation:** reject if violation rate ≠ $\alpha$ — but test has **low power** with small $T$.

```mermaid
flowchart TB
  VAR[VaR forecasts] --> COMP[Compare to realized losses]
  COMP --> IND[Violation indicators I_t]
  IND --> KUP[Kupiec coverage test]
  IND --> CHR[Christoffersen independence]
  KUP --> JOINT[Christoffersen conditional coverage]
  CHR --> JOINT
```

---

## Christoffersen Independence

Violations should be **i.i.d.** Bernoulli($\alpha$). Define transition counts:

- $n_{00}$: no violation → no violation
- $n_{01}$: no violation → violation
- $n_{10}$: violation → no violation
- $n_{11}$: violation → violation

Test whether violation probability depends on prior state (Markov alternative).

$$
LR_{\text{IND}} = -2 \ln \frac{L(\text{i.i.d.})}{L(\text{Markov})}
$$

$LR_{\text{IND}} \sim \chi^2(1)$ under independence.

---

## Conditional Coverage

$$
LR_{\text{CC}} = LR_{\text{UC}} + LR_{\text{IND}}
$$

Joint test: correct coverage **and** independent violations. $LR_{\text{CC}} \sim \chi^2(2)$.

---

## Practical Limitations

| Issue | Detail |
|-------|--------|
| Low power | 250 days → few violations at 99% VaR |
| **Window choice** | Rolling vs expanding |
| **Regulatory** | Basel traffic lights (jurisdiction-specific) |
| **Procyclical VaR** | Violations cluster in crises — expected under stress |
| **Model change** | Backtest breaks after recalibration |
| **ES elicitability** | ES harder to backtest than VaR |

---

## Robber Baron Integration (PLANNED)

- L8 Risk: automatic backtest report on VaR research artifacts
- Store $(t, \text{VaR}, L_t, I_t)$ tuples with provenance
- Link to model governance tier requirements

---

## References

- Kupiec (1995) — POFF test
- Christoffersen (1998) — conditional coverage
- Basel internal models approach (**EXTERNAL**, jurisdictional)
- Companion: [`../12-risk/var.md`](12-risk/var)
