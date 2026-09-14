# Kaplan–Schoar Public Market Equivalent (PME)

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`private-markets-valuation-performance.md`](private-markets-valuation-performance), [`commitment-pacing-j-curve.md`](commitment-pacing-j-curve)

---

## Executive Summary

The **Public Market Equivalent (PME)** compares private fund cash flows to a **public market benchmark** by asking: *What would this cash-flow stream be worth if invested in the index?* **Kaplan–Schoar PME** uses an IRR-style ratio; variants exist (LN PME, direct alpha). Benchmark choice and leverage differences dominate interpretation.

> **CONCEPTUAL**  
> PME is one diagnostic; it does not prove skill from a single fund or vintage.

---

## Kaplan–Schoar PME (Ratio Form)

Let $\{CF_t\}$ be LP net cash flows (calls negative, distributions positive) and $R_t$ be cumulative public index return.

Find $r^*$ such that:

$$
\sum_{t=0}^{T} \frac{CF_t}{(1 + r^*)^t} = \sum_{t=0}^{T} CF_t \cdot \frac{R_T}{R_t}
$$

(schematic — exact conventions vary by implementation)

**Interpretation (qualitative):**

- PME $> 1$: distributions + terminal value beat passive public investment of same flows
- PME $< 1$: underperformance vs benchmark

```mermaid
flowchart TB
  CF[Private fund cash flows] --> PME[PME calculation]
  IDX[Public index returns R_t] --> PME
  PME --> CMP[Compare to 1.0]
  CMP --> CAVE[Benchmark leverage vintage caveats]
```

---

## Variants

| Method | Idea |
|--------|------|
| **KS PME** | Ratio of discounted flows |
| **LN PME (Long-Nickels)** | NAV-adjusted public replication |
| **Direct alpha** | Excess return vs benchmark portfolio |
| **mPME** | Modified PME with terminal NAV |

Robber Baron **PLANNED** policy: pin one convention per research artifact.

---

## Benchmark Selection

| Choice | Issue |
|--------|-------|
| S&P 500 | US large-cap bias |
| Russell 2000 | Size mismatch |
| Sector indices | Strategy-specific |
| Levered index | PE uses leverage; match carefully |
| Global vs domestic | Fund geography |

**Leverage:** buyout funds use debt; public benchmark is often unlevered — adjust or document mismatch.

---

## Limitations

- **Survivorship** in fund databases
- **Stale NAV** at terminal date
- **Vintage clustering** — one PME per fund ignores macro
- **Non-conventional cash flows** — multiple IRR-like issues
- **Selection bias** in published fund data

---

## Robber Baron Integration (PLANNED)

- PME calculator with benchmark registry
- Report PME alongside DPI, TVPI, IRR — never alone
- Sensitivity to terminal NAV mark

---

## References

- Kaplan & Schoar (2005) — original PME
- Ludovic Phalippou — performance measurement critiques
- Companion: [`private-markets-valuation-performance.md`](private-markets-valuation-performance)
