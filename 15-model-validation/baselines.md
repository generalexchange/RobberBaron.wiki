# Baselines

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`model-comparison.md`](15-model-validation/model-comparison), [`statistical-validation.md`](15-model-validation/statistical-validation), [`../00-overview/research-methodology.md`](../00-overview/research-methodology.md)

---

## Simple View

A **baseline** is a transparent, weak-or-standard alternative that your model or strategy must beat under the same protocol. Without baselines, “good performance” is unanchored storytelling.

---

## Practical View

### Forecast baselines (examples)

- Last value / martingale  
- Historical mean / climatology  
- Simple AR / EWMA vol  
- Cross-sectional equal weight residual benchmarks  

### Strategy baselines (examples)

- Buy-and-hold universe  
- Equal weight / vol-scaled  
- Random trades with matched turnover  
- Published simple factor (when licensed/appropriate)  

> **WARNING**
> Choosing a deliberately terrible baseline to look strong is integrity failure.

### Rules

- Same costs and assumptions as candidate  
- Fixed before confirmatory evaluation  
- Reported even when candidate loses  

---

## Mathematical View

Skill and economic deltas are defined relative to \(\pi_b\) or \(F_b\). Absolute \(\Phi(\pi)\) without \(\Phi(\pi_b)\) is incomplete for promotion-grade claims.

---

## Robber Baron use case (PLANNED)

**Intent:** Validation rejects VALIDATED+ submissions lacking declared baselines.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`../16-research/benchmark-suite.md`](../16-research/benchmark-suite.md)  
- [`../16-research/financial-benchmarks.md`](../16-research/financial-benchmarks.md)  

---

*Beat something honest—or admit you only beat silence.*
