# Strategy Lifecycle

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`strategy-registry.md`](strategy-registry), [`model-lifecycle.md`](model-lifecycle)

---

## Simple View

Strategies follow a parallel lifecycle to models, with extra emphasis on cost/execution assumption bindings and evaluation refreshes.

---

## Practical View

| Event | Effect |
|-------|--------|
| Assumption set change | New strategy version |
| Re-backtest on new data | New evaluation artifact; tier may change |
| Health failure | Suspend signals |
| Integrity violation | Revoke listing |
| Creator delist | Retire with notice policy |

Evaluation refresh schedules are policy (**PLANNED**)—no fake SLA percentages here.

---

## Related pages

- [`../15-model-validation/strategy-score.md`](15-model-validation/strategy-score)  
- [`verification.md`](verification)  

---

*Strategies age—refresh evidence or retire the claim.*
