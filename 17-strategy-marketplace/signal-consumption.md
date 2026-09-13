# Signal Consumption

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../14-backtesting/execution-model.md`](../14-backtesting/execution-model.md), [`../18-compute-economics/signal-pricing.md`](../18-compute-economics/signal-pricing.md), [`licensing.md`](17-strategy-marketplace/licensing)

---

## Simple View

**Signal consumption** is how authorized consumers receive time-stamped model/strategy outputs (scores, target weights, structure suggestions) without Robber Baron becoming their broker.

---

## Practical View

### Delivery modes (intent)

| Mode | Notes |
|------|-------|
| Batch snapshots | Research replay |
| Streaming API | Low-latency class TBD |
| Embedded in General.exchange | **EXTERNAL** UX |
| On-prem / local inference | Per license; Core ML candidate |

### Semantics

- Signal timestamp = decision clock claim  
- Consumers responsible for their execution venue  
- Historical signals must preserve PIT truth (no silent revision without version bump)  

> **IMPORTANT**
> A signal is a hypothesis stream. Execution assumptions remain the consumer’s unless a separate product states otherwise.

---

## Mathematical View

Signal \(s_t = g(\mathcal{I}_t; m)\) delivered with metadata \((t, m_v, T, H)\). Late data handling policies must be explicit.

---

## Related pages

- [`strategy-lifecycle.md`](17-strategy-marketplace/strategy-lifecycle)  
- [`../26-policies/brokerage-boundary.md`](../26-policies/brokerage-boundary.md)  

---

*Consume the signal—own your fills.*
