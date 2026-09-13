# Early Exercise

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Early exercise** is optimally (or forced via assignment) exercising an American option before expiry. It can be rational when carry, dividends, or deep intrinsic value make waiting suboptimal—or forced when a short option is assigned.

---

## Practical View

### Classic heuristics (lab, not commandments)

| Situation | Tendency |
|-----------|----------|
| American call, no dividends | Rarely exercise early |
| American call, large discrete dividend | May exercise just before ex-div |
| American put, high rates / deep ITM | Early exercise can be optimal |
| Short option | Assignment can occur off “optimal” policy |

```mermaid
flowchart LR
  State[S, tau, divs, r] --> Policy[Exercise policy]
  Policy --> Hold[Continue]
  Policy --> Ex[Exercise]
```

> **WARNING**
> Backtests that never assign short Americans understate short-call risk around dividends and understate short-put risk in crashes.

### Robber Baron evaluation (PLANNED)

1. State exercise/assignment model explicitly.  
2. Stress “adversarial assignment” scenarios.  
3. Compare European-approximation error as a diagnostic—not as truth.

---

## Mathematical View

At each \((t,S)\), compare intrinsic \(g(S)\) to continuation value \(C(t,S)\). Exercise when \(g(S) > C(t,S)\). The free boundary \(S^*(t)\) separates regions; characterizing \(S^*(t)\) is a classic optimal-stopping problem.

---

## Related

- [american-options.md](09-options/american-options)  
- [binomial-trees.md](09-options/binomial-trees)  
- [../10-strategies/covered-call.md](../10-strategies/covered-call.md)  
