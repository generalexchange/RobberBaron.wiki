# Service Boundaries

> **Document status:** Architectural intent  
> **Implementation status:** Integrations and services described are **PLANNED**.  
> **Brand:** Robber Baron

---

## Purpose

Clear boundaries keep Robber Baron honest. This document defines what **Floppydisk**, **Robber Baron**, and **General.exchange** each own; where **brokerage** begins; and what **LLMs** are allowed to do.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Who owns what, in one breath |
| **L2** | Planned interface responsibilities |
| **L3** | Violations that create organizational and statistical debt |

---

## 1. Map at a glance

```mermaid
flowchart TB
  subgraph FD["Floppydisk EXTERNAL / PLANNED"]
    DATA[Market data system of record]
    CTX[Context / RAG / CAG]
    PROV[Provenance, quality, versions]
  end

  subgraph RB["Robber Baron THIS SYSTEM / PLANNED"]
    QUANT[Quant computation]
    FEAT[Features + ML + forecasts]
    SIM[Strategy, MC, risk, validation, score]
    ART[Research results]
  end

  subgraph GEX["General.exchange EXTERNAL / PLANNED"]
    UX[Product UX]
    POL[Product policy / compliance gates]
    SIG[User-facing signals / workflows]
  end

  subgraph BR["Brokerage EXTERNAL / PLANNED"]
    OMS[Order management]
    EXEC[Execution / custody]
  end

  FD -->|PIT data + context| RB
  RB -->|research artifacts| GEX
  GEX -->|execution intents under policy| BR
  LLM[LLM ASSISTIVE PLANNED] -.->|explain / draft / critique| RB
  LLM -.->|copy / help| GEX
```

---

## 2. Floppydisk vs Robber Baron vs General.exchange

### 2.1 Floppydisk owns data

| Owns | Does not own |
|------|----------------|
| Historical and reference market data curation | Strategy P&amp;L truth for Robber Baron books |
| Point-in-time APIs | Monte Carlo engines |
| Provenance, quality, dataset versions | Strategy scores |
| Context corpora and retrieval substrate | Broker orders |

**L1.** Floppydisk answers: “What was knowable about the market, when, and from where?”

**L3 violation.** Robber Baron quietly maintaining a competing long-term data lake “because it was faster” — until symbology diverges and nobody knows which history is real.

> **Decision intent:** Floppydisk is the data layer. See [ADR-001](01-architecture/adr/ADR-001-floppydisk-data-layer).

---

### 2.2 Robber Baron owns quant computation

| Owns | Does not own |
|------|----------------|
| Canonicalization **for research use** on top of Floppydisk contracts | Being system of record for raw vendor feeds |
| Feature engine, store, ML, forecasts | Product UX |
| Options/strategy search, MC, risk, validation, scoring | Final customer permissions / suitability |
| Research result schemas | Live brokerage sessions |

**L1.** Robber Baron answers: “Given Floppydisk truth, what distributional theses and scored strategies survive validation?”

> **Decision intent:** [ADR-002](01-architecture/adr/ADR-002-robber-baron-owns-quant-computation).

---

### 2.3 General.exchange is downstream

| Owns | Does not own |
|------|----------------|
| Product experience | Replacing Floppydisk |
| Policy gates on what users see / can do | Re-deriving PIT history ad hoc |
| Mapping research artifacts into user workflows | Being the Monte Carlo engine of record |

**L1.** General.exchange answers: “How do we present and govern these research outputs for users?”

> **Decision intent:** [ADR-003](01-architecture/adr/ADR-003-general-exchange-downstream).

---

## 3. Boundary contracts (planned)

### 3.1 Floppydisk → Robber Baron

**Allowed:** PIT snapshots, instrument master, corporate actions, quality flags, context bundles with `available_at`.

**Forbidden:** Undocumented side channels; “trust me” files without provenance.

**Semantic contract:** Robber Baron may cache, but caches are disposable; Floppydisk versions remain authoritative.

---

### 3.2 Robber Baron → General.exchange

**Allowed:** Versioned research result artifacts (thesis, bias, structures, risk, validation, score, provenance).

**Forbidden:** Raw unbounded model weights as the only API; secret sauce endpoints without schema; requiring GEX to run RB notebooks.

**Semantic contract:** Artifacts are advisory research objects. Product policy may drop, delay, or transform them.

---

### 3.3 General.exchange → Brokerage

**Allowed:** Explicit execution intents after policy checks.

**Forbidden:** Robber Baron calling brokers directly from research workers as a normal path.

```mermaid
sequenceDiagram
  participant RB as Robber Baron PLANNED
  participant GEX as General.exchange PLANNED
  participant POL as Policy gate
  participant BR as Brokerage
  RB->>GEX: ResearchResult
  GEX->>POL: evaluate
  alt allowed
    POL->>BR: execution intent
  else blocked
    POL-->>GEX: reject / modify
  end
```

> **Callout — Brokerage boundary:** Research compute and order routing must not share credentials, processes, or “just this once” scripts.

---

## 4. LLM role — assistive, not numerical oracle

| Allowed (ASSISTIVE) | Forbidden |
|---------------------|-----------|
| Draft thesis narrative from structured results | Invent prices, yields, or IV surfaces |
| Explain risk reports in plain language | Replace Monte Carlo expectations |
| Critique strategy logic for humans | Assign strategy scores as authority |
| Help navigate docs / code | Silent mutation of numeric fields |
| Suggest hypotheses for researchers to test | Claim trade certainty |

**L1.** LLMs are eloquent interns. Numerical engines are the accountants.

**L3.** If an LLM output can change a score without a numerical recompute, the boundary is already broken.

> **Invariant:** Any numeric field in a research result must be attributable to a non-LLM compute stage (or to Floppydisk source data).

---

## 5. Shared concerns without shared ownership

| Concern | Floppydisk | Robber Baron | General.exchange |
|---------|------------|--------------|------------------|
| Schema evolution | Data schemas | Feature/result schemas | UX view models |
| Security / secrets | Data access creds | Compute secrets | User/session secrets |
| Audit | Data lineage | Run lineage | User action audit |
| Compliance framing | Data licensing | Research disclaimers | Product disclosures |

Secrets never belong in docs or git. This repository documents **roles**, not credentials.

---

## 6. Anti-patterns checklist

- [ ] Robber Baron scrapes venues directly as primary history  
- [ ] General.exchange trains models on denormalized UI tables  
- [ ] Research notebooks hold live trading API keys  
- [ ] LLM writes Greeks into the artifact JSON  
- [ ] Brokerage drop-copy silently labels ML training data without design  

---

## 7. Related documents

- [architecture.md](01-architecture/architecture)  
- [system-components.md](01-architecture/system-components)  
- [adr/ADR-001-floppydisk-data-layer.md](01-architecture/adr/ADR-001-floppydisk-data-layer)  
- [adr/ADR-002-robber-baron-owns-quant-computation.md](01-architecture/adr/ADR-002-robber-baron-owns-quant-computation)  
- [adr/ADR-003-general-exchange-downstream.md](01-architecture/adr/ADR-003-general-exchange-downstream)  

---

*Boundaries are how Robber Baron stays a quant engine — not a data lake, not a broker, and not a chatbot with confidence.*
