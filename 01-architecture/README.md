# Architecture Documentation Index

> **Robber Baron** — quantitative trading engine behind General.exchange  
> **Repo state:** Documentation-first. Software components described here are **PLANNED** unless marked as pure concepts.

---

## Start here

| Document | Description |
|----------|-------------|
| [architecture.md](01-architecture/architecture) | **Master architecture paper** — full pipeline, Robber Baron equation, Mermaid diagrams |
| [system-components.md](01-architecture/system-components) | Component catalog with status badges |
| [data-flow.md](01-architecture/data-flow) | How data moves (clocks, contracts, forbidden flows) |
| [computation-flow.md](01-architecture/computation-flow) | How computation proceeds to a research result |
| [service-boundaries.md](01-architecture/service-boundaries) | Floppydisk vs Robber Baron vs General.exchange; brokerage; LLM role |
| [research-vs-production.md](01-architecture/research-vs-production) | Python research vs Rust production path vs Core ML |
| [python-rust-coreml.md](01-architecture/python-rust-coreml) | Division of labor; measured performance; conversion caveats |

---

## Architecture Decision Records

| ADR | Title | Status |
|-----|-------|--------|
| [ADR-001](01-architecture/adr/ADR-001-floppydisk-data-layer) | Floppydisk as the data layer | Accepted (intent) |
| [ADR-002](01-architecture/adr/ADR-002-robber-baron-owns-quant-computation) | Robber Baron owns quant computation | Accepted (intent) |
| [ADR-003](01-architecture/adr/ADR-003-general-exchange-downstream) | General.exchange is downstream | Accepted (intent) |
| [ADR-004](01-architecture/adr/ADR-004-python-for-research) | Python for research | Accepted (intent) |
| [ADR-005](01-architecture/adr/ADR-005-rust-for-performance-sim) | Rust for performance-sensitive sim | Accepted (intent) |
| [ADR-006](01-architecture/adr/ADR-006-coreml-local-deploy) | Core ML for local deploy | Proposed (intent) |
| [ADR-007](01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine) | Monte Carlo as uncertainty engine | Accepted (intent) |
| [ADR-008](01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle) | ML as forecast, not trade oracle | Accepted (intent) |
| [ADR-009](01-architecture/adr/ADR-009-point-in-time-data) | Point-in-time data discipline | Accepted (intent) |
| [ADR-010](01-architecture/adr/ADR-010-walk-forward-validation) | Walk-forward validation | Accepted (intent) |

---

## Neighbor doc sets

| Set | Path | Role |
|-----|------|------|
| Floppydisk data layer | [../02-floppydisk/](../02-floppydisk/) | PIT, provenance, quality, versioning |
| Market data domains | [../03-market-data/](../03-market-data/) | Domain knowledge Robber Baron must eventually consume |

---

## Pipeline reminder

```text
DATA → INGESTION → CANONICALIZATION → FEATURE ENGINE → FEATURE STORE
  → ML → FORECAST DISTRIBUTIONS → OPTIONS/STRATEGY → MONTE CARLO
  → RISK → VALIDATION → STRATEGY SCORE → RESEARCH RESULT
```

---

## Reading levels

Documents in this tree use three levels:

1. **L1 Intuition** — plain-language purpose  
2. **L2 Mechanics** — planned contracts and flows  
3. **L3 Implications** — failure modes and discipline  

Callouts mark **Concept**, **PLANNED**, **Invariant**, and **Anti-pattern**.

---

*No secrets. No fake shipping claims. Architectural intent for Robber Baron.*
