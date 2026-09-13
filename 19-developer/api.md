# API Surface (PLANNED — Does Not Exist Yet)

> **STATUS: No Robber Baron APIs exist yet.**  
> **As of:** documentation pass 2026-09  
>
> There is no OpenAPI spec, no gRPC proto set, no HTTP server, and no authenticated endpoint in this repository. This document captures **intended** service boundaries so future API design does not invent ad-hoc surfaces.

---

## Current reality

| Artifact | Present? |
|----------|----------|
| REST / HTTP API | No |
| gRPC / Protobuf | No |
| GraphQL | No |
| WebSocket market streams from this engine | No |
| AuthN / AuthZ for engine callers | No |
| Public sandbox URL | No |

If you need market data today, that is a Floppydisk (EXTERNAL) concern—not something this repo serves.

---

## Planned API goals

When APIs appear, they should expose **research computation contracts**, not brokerage:

1. Submit / retrieve feature and forecast jobs  
2. Run strategy evaluation and Monte Carlo ensembles under explicit configs  
3. Return risk summaries and validation reports as versioned artifacts  
4. Never silently mutate production trading state (General.exchange is downstream)  

---

## Illustrative resource groups (not implemented)

| Group | Intent | Non-goal |
|-------|--------|----------|
| `/v1/features` | Materialize feature sets as-of timestamp | Become a data vendor |
| `/v1/forecasts` | Produce forecast distributions | Guarantee PnL |
| `/v1/strategies` | Evaluate strategy hypotheses | Place broker orders |
| `/v1/montecarlo` | Path ensembles + diagnostics | Fake precision claims |
| `/v1/risk` | Risk metrics on ensembles | Regulatory capital engine claim without scope |
| `/v1/research` | ResearchResult bundles | Marketing dashboards |

Path names are **placeholders**. Final routing may differ; what must not differ is the research integrity semantics.

---

## Contract principles (PLANNED)

| Principle | Detail |
|-----------|--------|
| Explicit as-of | Every request that touches market state declares point-in-time |
| Versioned schemas | Breaking changes require major version bumps |
| Artifact IDs | Results are addressable, reproducible objects |
| Error honesty | Distinguish data gaps, validation failures, and engine bugs |
| No hidden credentials | Brokers / Marquee-like services are out of scope for this engine API |

---

## Auth model (PLANNED intent only)

- Service-to-service credentials between Floppydisk → Robber Baron → General.exchange  
- Least privilege; short-lived tokens preferred  
- Audit logs for research job submission  
- **Do not** document real secrets; **do not** commit `.env` with live keys  

---

## Compatibility with GS Quant study

Studying GS Quant’s open-source surface is useful for **packaging and domain modeling ideas**. It is not a license to clone proprietary Marquee APIs or claim affiliation. See [`../22-open-source/gs-quant.md`](../22-open-source/gs-quant.md).

---

## Related docs

- [sdk.md](19-developer/sdk) — planned clients  
- [configuration.md](19-developer/configuration)  
- [security.md](19-developer/security)  
- [`../01-architecture/service-boundaries.md`](../01-architecture/service-boundaries.md)  

---

*API documentation for APIs that do not exist yet. Intent only.*
