# Monte Carlo Literature

> **Status:** RESEARCH survey  
> **As of:** documentation pass 2026-09

---

## Core reference

**Glasserman (2004), *Monte Carlo Methods in Financial Engineering*** — MONOGRAPH synthesizing path simulation, variance reduction, Greeks estimation, and American MC. This is the default bookshelf for Robber Baron’s uncertainty engine (ADR-007).

---

## Themes relevant to Robber Baron

### Path generation

Discretization of SDEs (Euler–Maruyama, higher-order schemes), exact simulation where available, and careful handling of boundaries (e.g., CIR/Heston positivity issues).

### Variance reduction

Antithetic variates, control variates, stratified sampling, importance sampling, Latin hypercube / QMC hybrids—trade bias, variance, and implementation complexity. See also Asmussen & Glynn for general stochastic simulation theory.

### Americans via simulation

**Longstaff & Schwartz (2001)**; **Broadie & Glasserman (1997)** and related work—regression and bundling ideas for early exercise. Quality: PRIMARY.

### Quasi-Monte Carlo

Low-discrepancy sequences can help smooth integrand problems; dimension and effective smoothness matter. Treat as advanced optimization after correctness.

### Nested MC / risk

Portfolio risk often needs nested simulation (outer scenarios × inner repricing). Literature warns about bias/cost; Robber Baron compute-economics docs should eventually budget this explicitly.

---

## What literature does *not* give you

- A free lunch on tail accuracy with tiny path counts  
- Permission to skip seed logging  
- Automatic calibration of real-world dynamics from option prices without assumptions  

---

## Cross-links

- [`../11-monte-carlo/`](../11-monte-carlo/)  
- [`../20-case-studies/monte-carlo-vs-point-forecast.md`](../20-case-studies/monte-carlo-vs-point-forecast.md)  
