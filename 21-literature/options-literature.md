# Options Literature

> **Status:** RESEARCH survey  
> **As of:** documentation pass 2026-09

---

## Classical pricing

**Black & Scholes (1973)** and **Merton (1973)** establish continuous-time hedging arguments yielding European call/put prices under geometric Brownian motion and related assumptions. **Quality:** PRIMARY.

**Cox, Ross & Rubinstein (1979)** give a discrete binomial approximation that clarifies replication and converges toward Black–Scholes—useful pedagogically and for American features in lattices. **Quality:** PRIMARY.

Robber Baron implication: closed forms are **reference oracles** for tests, not the full research stack.

---

## Stochastic volatility & smile

**Heston (1993)** introduces a tractable stochastic volatility model with characteristic-function European pricing. **Quality:** PRIMARY.

**Hagan et al. (2002) SABR** provides a widely used smile parameterization for rates and beyond; practitioners rely on asymptotic implied-vol formulas. **Quality:** PRIMARY / PRACTITIONER adoption.

**Gatheral (*The Volatility Surface*)** synthesizes how market smiles move and how models fail. **Quality:** MONOGRAPH.

Robber Baron implication: strategy research must state whether dynamics are flat-vol, LV, SV, or jump-augmented—silent flat BS for wingy shorts is a methodology bug.

---

## Early exercise & Americans

**Longstaff & Schwartz (2001)** popularize regression-based Monte Carlo for American/Bermudan exercise boundaries. **Quality:** PRIMARY.

Lattice and PDE methods remain competitive depending on dimension. Robber Baron should pick numerically by problem structure (see Glasserman for MC context).

---

## Jumps & fat tails

**Merton (1976)** jump-diffusion and later Lévy/EVT practitioner literatures warn that continuous hedging stories break. For short premium, jump risk is not optional color—it is central.

---

## Greeks & risk-neutral vs real-world

TEXTBOOK treatments (Hull; Shreve) carefully separate pricing measure from forecasting measure. Robber Baron case studies emphasize the same split: market-implied surfaces vs research \(\hat{F}\).

---

## Selected further directions (pointers only)

- Local volatility (Dupire lineage)  
- Rough volatility (Gatheral–Jaisson–Rosenbaum and follow-ons) — newer; weigh PEER-REVIEWED carefully  
- Barrier/exotic pricing surveys in computational finance texts  

Do not reproduce proofs here; implement against cited assumptions and test vectors.
