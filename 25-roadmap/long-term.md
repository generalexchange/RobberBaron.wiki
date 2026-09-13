# Long-Term Roadmap

> **Status:** PLANNED intent. Speculative sequencing.  
> **Brand:** Robber Baron  
> **Depends on:** [`medium-term.md`](medium-term)

---

## Simple View

Long-term extends Robber Baron into **multi-tenant distribution**: marketplace registries, creator economics, compute metering/credits, richer health monitoring, and *optional* settlement rails (USDC / Cosmos-oriented ideas)—always with brokerage boundaries respected.

---

## Practical View — Themes

| Theme | Docs |
|-------|------|
| Strategy/model marketplace | [`../17-strategy-marketplace/`](17-strategy-marketplace/) |
| Metering & credits | [`../18-compute-economics/`](18-compute-economics/) |
| USDC settlement (optional) | [`../18-compute-economics/usdc-settlement.md`](18-compute-economics/usdc-settlement) |
| Cosmos architecture (research) | [`../18-compute-economics/cosmos-architecture.md`](18-compute-economics/cosmos-architecture) |
| Core ML local deploy maturity | ADR-006 |
| General.exchange deep integration | ADR-003 (**EXTERNAL**) |
| Full RBV human+auto gates | [`../15-model-validation/verification-tests.md`](15-model-validation/verification-tests) |

> **IMPORTANT**
> Long-term economics must not redefine Robber Baron as a casino of unverified signals.

### Hard boundaries that persist

- Not a broker ([`../26-policies/brokerage-boundary.md`](26-policies/brokerage-boundary))  
- Settlement ≠ numerical engine  
- Verification ≠ profitability  

---

## Related pages

- [`../26-policies/what-robber-baron-should-not-become.md`](26-policies/what-robber-baron-should-not-become)  
- [`research-backlog.md`](research-backlog)  

---

*Distribute evidence at scale—without scaling self-deception.*
