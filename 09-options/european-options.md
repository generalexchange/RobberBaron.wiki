# European Options

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

A **European** option can be exercised **only at expiry**. This simplifies pricing (BS closed forms under GBM; MC without optimal stopping) and is the default in much textbook theory. Many index options are European; always verify specifications.

---

## Practical View

| Advantage for research | Still not free of issues |
|------------------------|---------------------------|
| Closed forms / parity | Settlement conventions |
| No early assignment | Pin risk at expiry |
| Clean surface theory | Discrete dividends still hard |

```mermaid
flowchart LR
  t[t < T] -->|no exercise| Hold[Hold only]
  T[t = T] --> Ex[Exercise / expire]
```

> **RESEARCH NOTE**
> European ≠ “easy market.” Liquidity, corporate actions on the underlier, and settlement basis still dominate practical evaluation.

---

## Mathematical View

\[
V_t = e^{-r(T-t)}\mathbb{E}^{\mathbb{Q}}[g(S_T)\mid\mathcal{F}_t]
\]

for constant \(r\). Put–call parity holds for European options under standard assumptions (see [calls-and-puts.md](09-options/calls-and-puts)).

---

## Related

- [black-scholes.md](09-options/black-scholes)  
- [american-options.md](09-options/american-options)  
- [payoff-functions.md](09-options/payoff-functions)  
