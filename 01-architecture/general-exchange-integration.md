# General.exchange Integration

> **Status:** Architectural intent — **PLANNED**  
> **Brand:** Robber Baron  
> **Source:** GOD prompt General.exchange downstream boundary; ADR-003  
> **Companions:** [`adr/ADR-003-general-exchange-downstream.md`](adr/ADR-003-general-exchange-downstream), [`service-boundaries.md`](service-boundaries), [`../02-floppydisk/robber-baron-data-contract.md`](02-floppydisk/robber-baron-data-contract)

---

## Executive Summary

**General.exchange** (**EXTERNAL**) is the **downstream product surface** for users—research narratives, strategy cards, risk summaries, and marketplace flows. **Robber Baron** (**PLANNED**) is the **quantitative engine** that produces **auditable research artifacts**. General.exchange **consumes** those artifacts; it does **not** replace Floppydisk data custody or Robber Baron computation.

This separation keeps **product policy** (what users may see) distinct from **research integrity** (what the numbers mean).

> **IMPORTANT**  
> General.exchange may **refuse, delay, or annotate** Robber Baron outputs. That is a feature—not a bug.

---

## Ecosystem Position

```mermaid
flowchart LR
  FD[Floppydisk<br/>EXTERNAL]
  RB[Robber Baron<br/>PLANNED]
  GE[General.exchange<br/>EXTERNAL]
  FD -->|PIT data contract| RB
  RB -->|research artifacts| GE
  GE -->|user policy gates| USER[Users]
```

**Not allowed:** General.exchange as second quant engine; Robber Baron owning UX copy as source of truth.

See: [`../00-overview/system-map.md`](00-overview/system-map).

---

## Downstream Consumption Boundary

### What General.exchange may consume

| Artifact type | Examples | Use |
|---------------|----------|-----|
| **Forecast bundles** | Distributions, conformal sets (**PLANNED**) | Display, alerts |
| **Strategy specs** | Rules, parameters, verification tier | Marketplace |
| **Simulation summaries** | OOS metrics, stress results | Cards, disclaimers |
| **Risk aggregates** | VaR/CVaR scenarios (**PLANNED**) | Portfolio views |
| **Research narratives** | LLM-assisted text **bound to archive fields** | Education |
| **Provenance pointers** | `dataset_version_id`, trial counts | Transparency |

### What General.exchange must not treat as authoritative for research

| Surface | Risk |
|---------|------|
| Denormalized UI tables | Stale vs archive |
| Cached leaderboard sort keys | Selection without multiplicity context |
| User-specific filters | Non-reproducible subsets |
| Marketing summaries | Overstated certainty |

> **WARNING**  
> Training Robber Baron models on General.exchange UI projections without explicit redesign is **forbidden** (ADR-003 mitigation).

---

## Artifact Contract (PLANNED)

Robber Baron publishes **immutable research artifacts** with schema version:

```json
{
  "artifact_id": "uuid",
  "artifact_type": "forecast | strategy | validation_report",
  "created_at": "ISO-8601",
  "robber_baron_engine_version": "semver",
  "dataset_version_id": "floppydisk pin",
  "verification_tier": "integer",
  "integrity_bundle": {
    "trials_attempted": "integer",
    "deflated_sharpe": "optional",
    "pbo": "optional",
    "spa_p_value": "optional"
  },
  "payload": {},
  "disclaimer_ref": "research-disclaimer"
}
```

General.exchange stores **pointers + display projections**—not a fork of truth.

---

## Policy Gates (General.exchange Owned)

Product may apply:

| Gate | Example |
|------|---------|
| **Verification tier floor** | Hide tier-0 strategies from marketplace |
| **Asset class policy** | No crypto per jurisdiction |
| **Risk labels** | High tail risk badge |
| **Cooling period** | Delay surfacing until monitoring window |
| **User skill gating** | Options strategies for qualified users only |

Robber Baron **computes** tier; General.exchange **enforces** surfacing ([`../17-strategy-marketplace/verification.md`](17-strategy-marketplace/verification)).

---

## Latency & Freshness Expectations

| Path | Expectation |
|------|-------------|
| Batch research jobs | Minutes to hours — acceptable |
| Intraday forecasts | SLA TBD — must not bypass PIT |
| User-facing quotes | General.exchange cache policy |

Pressure to "just compute in the API layer" is an **architecture violation**. Mitigation: precompute + pin artifacts.

---

## Narrative & LLM Boundary

General.exchange may use LLMs for **presentation**. Rules:

1. Numbers **injected** from artifact payload—not invented.  
2. Mandatory disclaimers linked ([`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer)).  
3. No claim of guaranteed returns.  
4. Attribution: **General Exchange** only ([`../26-policies/contributor-attribution.md`](26-policies/contributor-attribution)).

Robber Baron RAG/CAG docs: [`../08-rag-cag/`](08-rag-cag/).

---

## Failure Modes

| Failure | Consequence | Mitigation |
|---------|-------------|------------|
| **UX fork of truth** | Users see different numbers than archive | Single artifact_id binding |
| **Shadow quant in GE** | Untested formulas in production | ADR enforcement |
| **Stale cache as fresh** | Wrong decisions | TTL + version display |
| **Omit integrity fields** | Overfit strategies look legit | Require integrity_bundle for promotion |
| **Training on UI data** | Feedback loop contamination | ADR-003 prohibition |
| **Bypass brokerage boundary** | Regulatory exposure | [`../26-policies/brokerage-boundary.md`](26-policies/brokerage-boundary) |

---

## Comparison Table

| Concern | Floppydisk | Robber Baron | General.exchange |
|---------|------------|--------------|------------------|
| Raw vendor data | Owns | Consumes | Does not own |
| PIT clocks | Owns | Honors | Displays as-of |
| Forecast math | No | Owns | Displays |
| Backtest / MC | No | Owns | Summarizes |
| User policy | No | No | Owns |
| Brokerage | No | No | Boundary partner |

---

## Robber Baron Integration (PLANNED)

| Component | Role |
|-----------|------|
| **Artifact publisher** | Write-once store with schema validation |
| **Verification tiering** | Computed pre-publish |
| **Integrity bundle** | §49 fields attached when applicable |
| **Webhook / poll API** | General.exchange subscribes (**EXTERNAL**) |
| **Dispute resolution** | Archive wins over UI |

**Implementation status:** **PLANNED** — no publisher code in-repo.

---

## Related ADRs & Docs

- [`adr/ADR-003-general-exchange-downstream.md`](adr/ADR-003-general-exchange-downstream)  
- [`adr/ADR-002-robber-baron-owns-quant-computation.md`](adr/ADR-002-robber-baron-owns-quant-computation)  
- [`../00-overview/what-is-robber-baron.md`](00-overview/what-is-robber-baron)  
- [`../17-strategy-marketplace/README.md`](17-strategy-marketplace/README)  
- [`../26-policies/what-robber-baron-should-not-become.md`](26-policies/what-robber-baron-should-not-become)  

---

## References

- Internal: ADR-003; GOD prompt General.exchange boundary.  
- Product boundary: [`../26-policies/brokerage-boundary.md`](26-policies/brokerage-boundary).  
- Research integrity: [`../15-model-validation/research-integrity.md`](15-model-validation/research-integrity).

---

## Status Block

| Field | Value |
|-------|-------|
| Brand | Robber Baron |
| General.exchange | EXTERNAL |
| Integration | PLANNED |
| Affiliation claims | None |

---

*Robber Baron proves nothing to users directly—it publishes artifacts. General.exchange decides how much truth the product can carry.*
