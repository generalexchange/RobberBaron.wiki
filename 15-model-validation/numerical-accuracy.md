# Numerical Accuracy

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`reproducibility.md`](15-model-validation/reproducibility), [`../16-research/deterministic-research.md`](../16-research/deterministic-research.md), [`../11-monte-carlo/convergence.md`](../11-monte-carlo/convergence.md)

---

## Simple View

**Numerical accuracy** concerns whether computed results faithfully implement the intended mathematics: stable algorithms, controlled rounding, correct reductions, convergent Monte Carlo, and sane handling of edge cases (zeros, gaps, corporate actions).

---

## Practical View

### Check families (PLANNED)

| Check | Intent |
|-------|--------|
| Invariants | Conservation of shares across splits (policy) |
| Golden vectors | Tiny fixtures with known outputs |
| Convergence | MC SE vs path count |
| Cross-impl | Python research vs Rust sim agreement within ε |
| Stress inputs | NaNs, empty panels, one-day samples |

> **IMPORTANT**
> Disagreeing implementations are a verification failure—even if both look “reasonable.”

---

## Mathematical View

Let \(u^\star\) be the mathematical target and \(\hat u_h\) the numerical approximation with discretization/MC parameter \(h\). Require \(\|\hat u_h - u^\star\| \to 0\) as \(h\to h_\star\), and practical bound \(\|\hat u_h - \hat u_{h'}\| \le \varepsilon\) for accepted settings.

---

## Robber Baron use case (PLANNED)

**Intent:** Property tests and golden fixtures gate merges once code exists; numeric ε policies versioned.

**Implementation status:** **PLANNED**. No code yet.

---

## Related pages

- [`verification-tests.md`](15-model-validation/verification-tests)  
- [`../01-architecture/python-rust-coreml.md`](../01-architecture/python-rust-coreml.md)  

---

*Wrong arithmetic is not a market view.*
