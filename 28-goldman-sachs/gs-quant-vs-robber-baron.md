# GS Quant vs Robber Baron — Comparison

> **Status:** RESEARCH  
> **As of:** documentation pass 2026-09  
> **Affiliation:** Robber Baron is **not** affiliated with or endorsed by Goldman Sachs.  
> **Note:** No fake coverage percentages. Qualitative comparison for planning.

---

## Simple View

GS Quant and Robber Baron both live in **quantitative finance**, but they are **different products with different mandates**. GS Quant is an **external** Apache-2.0 toolkit published by Goldman Sachs engineering. Robber Baron is an **independent**, documentation-first research engine focused on **forecasts → Monte Carlo → validation**.

This page helps contributors avoid **false parity** and **brand cosplay**.

---

## Master comparison table

| Dimension | GS Quant | Robber Baron |
|-----------|----------|--------------|
| **Status in this repo** | EXTERNAL reference | PLANNED engine |
| **Primary author (upstream)** | Goldman Sachs (OSS maintainers) | General Exchange / generalexchange |
| **License** | Apache-2.0 (verify on pin) | TBD (prefer permissive) |
| **Affiliation** | Goldman Sachs engineering project | **Independent — not GS** |
| **Product goal** | Cross-asset quant toolkit + platform adjacency | ML forecasts + MC uncertainty + strategy validation |
| **Code in RobberBaron-1 repo** | None (study docs only) | Docs only (2026-09) |
| **Platform (Marquee)** | Some public workflows | **Excluded from core** |
| **Data plane** | Mixed local + hosted examples | Floppydisk (**EXTERNAL**) |
| **Execution** | Not RB execution layer | General.exchange downstream (**EXTERNAL**) |
| **Monte Carlo role** | One analytics mode among many | **Central** (ADR-007) |
| **ML forecast role** | Not central mandate | **Native** |
| **Validation culture** | Researcher responsibility | **First-class** (walk-forward, ADR-010) |
| **Options/pricing** | Broad cross-asset | Selective + QuantLib + MC (**PLANNED**) |
| **Backtesting honesty docs** | Partial via examples | Extensive [`../14-backtesting/`](14-backtesting/) |
| **Brand language** | Goldman Sachs trademark (upstream) | Never "Goldman Sachs-grade" |

---

## Capability matrix (qualitative)

Legend: **●** central · **◐** partial / study · **○** not focus · **—** N/A in repo

| Capability | GS Quant (public OSS study) | Robber Baron (planned) |
|------------|----------------------------|------------------------|
| Typed instruments | ● | ◐ (RB schemas **PLANNED**) |
| Cross-asset coverage | ● broad | ◐ phased |
| Declarative risk measures | ● | ◐ `RiskRequest` **PLANNED** |
| Scenario/stress libraries | ◐ | ◐ curated packs **PLANNED** |
| Portfolio optimization | ◐ | ◐ forecast-driven **PLANNED** |
| Black-Litterman history | HISTORICAL research | ○ optional method |
| Derivatives greeks | ● | ◐ QuantLib + RB |
| Vol surfaces | ◐ | ◐ [`../09-options/`](09-options/) |
| Time series / stats | ◐ wraps ecosystem | ● compose sklearn/statsmodels |
| Financial ML leakage guards | ○ | ● native |
| Probabilistic forecasts | ○ | ● native |
| MC under forecast law | ◐ | ● native |
| Experiment tracking | ○ in toolkit | ◐ MLflow-class **PLANNED** |
| Strategy marketplace | ○ | ◐ [`../17-strategy-marketplace/`](17-strategy-marketplace/) |
| Open documentation | upstream docs | ● this repo |

---

## Architectural positioning

```mermaid
flowchart TB
  subgraph external [EXTERNAL]
    GQ[GS Quant study optional dep]
    FD[Floppydisk]
    GE[General.exchange]
    QL[QuantLib]
  end
  subgraph rb [Robber Baron PLANNED core]
    ML[Financial ML]
    FC[Forecast distributions]
    MC[Monte Carlo]
    ST[Strategy]
    RK[Risk]
    VAL[Validation]
    ML --> FC --> MC
    FC --> ST
    ST --> MC --> RK --> VAL
  end
  FD --> ML
  QL -. selective .-> rb
  GQ -. study adapter .-> rb
  VAL --> GE
```

---

## Three-level mandate contrast

### Simple

- **GS Quant:** "How do we package institutional-style quant analytics in open Python?"  
- **Robber Baron:** "How do we research strategies under honest uncertainty and validation?"

### Practical

| Workflow step | GS Quant lens | Robber Baron lens |
|---------------|---------------|-------------------|
| Data | Context + identifiers; some hosted | Floppydisk PIT contract |
| Signal | May vary by example | ML with leakage controls |
| Simulation | Risk/scenario MC | Forecast-driven MC |
| Decision | Portfolio/risk analytics | Strategy selection under constraints |
| Evidence | User-defined | Pre-registered validation report |

### Deep (epistemic)

GS Quant OSS **does not certify** strategy edge. Robber Baron exists because **prediction ≠ proof** ([`../00-overview/philosophy.md`](00-overview/philosophy)). Studying GS Quant improves **engineering**; RB validation improves **claims discipline**.

---

## When GS Quant is the better reference

| Situation | Use GS Quant study |
|-----------|-------------------|
| Designing instrument object hierarchies | Yes |
| Declarative measure API sketches | Yes |
| Cross-asset naming conventions | Yes |
| Packaging optional extras | Yes |
| OSS release hygiene | Yes |

---

## When Robber Baron must lead natively

| Situation | RB native |
|-----------|-----------|
| Walk-forward &amp; purge/embargo | **Required** |
| Forecast distribution objects | **Required** |
| MC seed policy + replay | **Required** |
| Validation report schema | **Required** |
| Research disclaimer integration | **Required** |

---

## Anti-patterns

| Anti-pattern | Why harmful |
|--------------|-------------|
| "RB implements GS Quant" | False advertising |
| Feature parity roadmap | Dilutes mandate |
| Marquee in core diagrams | Wrong boundary |
| Sharpe-only comparisons | Tail blindness |
| Copying upstream examples without license hygiene | Legal risk |

---

## Decision summary

| Question | Answer |
|----------|--------|
| Is RB a fork of GS Quant? | **No** |
| Is RB endorsed by GS? | **No** |
| Can RB use GS Quant later? | **Maybe**, narrow adapter + ADR |
| Must RB use GS Quant? | **No** |
| Default today? | **Study-only** |

---

## See also

- [gs-quant-integration-strategy.md](gs-quant-integration-strategy)  
- [gs-quant-overview.md](gs-quant-overview)  
- [`../22-open-source/comparison-matrix.md`](22-open-source/comparison-matrix)  
- [`../22-open-source/gs-quant.md`](22-open-source/gs-quant)  
- [`../00-overview/what-is-robber-baron.md`](00-overview/what-is-robber-baron)
