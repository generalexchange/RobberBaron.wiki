# Brokerage Boundary

> **Status:** RESEARCH / PLANNED policy intent.  
> **Brand:** Robber Baron  
> **Companions:** [`what-robber-baron-should-not-become.md`](26-policies/what-robber-baron-should-not-become), [`../14-backtesting/execution-model.md`](../14-backtesting/execution-model.md), [`../17-strategy-marketplace/signal-consumption.md`](../17-strategy-marketplace/signal-consumption.md)

---

## Simple View

**Robber Baron is not a brokerage.** It does not custody customer securities cash as a broker, route live exchange orders as a broker-dealer, or promise best execution as a regulated execution venue.

Execution models inside Robber Baron are for **research simulation and evaluation**.

> **IMPORTANT**
> Signals and strategies may inform a user’s decisions elsewhere (including General.exchange—**EXTERNAL**—or third-party brokers). That downstream path is not “Robber Baron became a broker.”

---

## Practical View — Allowed vs disallowed (intent)

| Allowed (research product) | Disallowed (as Robber Baron core) |
|----------------------------|-----------------------------------|
| Simulated fills & costs | Holding client assets as broker |
| Signal APIs with disclaimers | Guaranteed live order routing claims |
| Paper evaluation ledgers | Marketing as “we execute your edge” |
| Docs of execution assumptions | Blurring sim fills with live fills in UX |

### Language rules

- Prefer “simulated execution,” “research fill model,” “signal.”  
- Avoid “we filled your order” unless a separately licensed affiliated entity exists and is clearly named (none in this repo).  

### Marketplace

Selling signals ≠ executing trades. Consumers own venue choice. See [`../16-research/research-disclaimer.md`](../16-research/research-disclaimer.md).

---

## Mathematical View

Robber Baron maps \(\mathcal{I}_t \mapsto s_t\) (and evaluates \(\pi\) under \(F_{\mathcal{A}}\)). A broker maps intents to live venue orders \(o_t\) with legal duties. These maps must not be conflated in product architecture.

---

## Related pages

- [`../00-overview/what-is-robber-baron.md`](../00-overview/what-is-robber-baron.md)  
- [`../01-architecture/adr/ADR-003-general-exchange-downstream.md`](../01-architecture/adr/ADR-003-general-exchange-downstream.md)  

---

*Simulate fills; don’t impersonate a broker.*
