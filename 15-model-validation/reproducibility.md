# Reproducibility (Validation)

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../16-research/reproducibility.md`](../16-research/reproducibility.md), [`numerical-accuracy.md`](15-model-validation/numerical-accuracy), [`../16-research/computational-provenance.md`](../16-research/computational-provenance.md)

---

## Simple View

**Reproducibility** means an independent rerun with the same inputs, code, config, and seeds produces the same research-relevant outputs (within stated numeric tolerances).

If you cannot reproduce it, you cannot validate it.

> **IMPORTANT**
> “Works on my laptop” is not a reproducibility claim without an environment lock.

---

## Practical View

### Bundle contents (intent)

- Code commit hash  
- Config / protocol hash  
- Data snapshot ids  
- Seeds  
- Dependency lockfiles  
- Environment description (OS/arch—see [`../16-research/research-hardware.md`](../16-research/research-hardware.md))  
- Output digests  

### Levels

| Level | Meaning |
|-------|---------|
| Bit-identical | Exact match (ideal for deterministic paths) |
| Tolerance match | Within ε for floats / MC SE |
| Semantic match | Same conclusions under protocol (weaker) |

Stochastic Monte Carlo requires seed control + tolerance policy—see [`../11-monte-carlo/confidence-intervals.md`](../11-monte-carlo/confidence-intervals.md).

---

## Mathematical View

Let \(R(c, d, s)\) be the runner. Reproducibility asserts \(R(c,d,s)=R(c,d,s)\) across machines under the same deterministic semantics, or \(\|R_1-R_2\| \le \varepsilon\) when nondeterminism is bounded.

---

## Robber Baron use case (PLANNED)

**Intent:** CI reproduces golden experiments; failure blocks tier upgrades.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`../16-research/deterministic-research.md`](../16-research/deterministic-research.md)  
- [`verification-tests.md`](15-model-validation/verification-tests)  

---

*No archive, no claim.*
