# JAX

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** Apache-2.0 (commonly stated) — **verify before vendoring**  
> **Stack position:** Experimental accelerator / autodiff / composable function transforms

---

## Simple View

JAX is a **NumPy-like functional array library** with composable transforms: `grad`, `jit`, `vmap`, `pmap`. It shines for research that wants clear mathematical code + accelerators without classical deep-learning framework ceremony—though it also hosts serious DL stacks (Flax, Equinox, etc.).

Robber Baron marks JAX as **experimental optional**: powerful, but team-costly if PyTorch already covers DL needs.

---

## Purpose

JAX (Bradbury et al. / Google Research lineage; cite current project docs for stewardship) provides:

- Autodiff of pure Python/NumPy-style functions
- JIT compilation (XLA)
- Vectorization and parallel maps
- A functional style that encourages reproducible pure transforms

Potential RB niches: custom scoring rules, differentiable simulations (carefully), researchy Monte Carlo gradients—only when justified.

---

## Strength

| Strength | Robber Baron angle |
|----------|-------------------|
| Clean math→code | Good for prototype estimators |
| `vmap` | Batching paths / scenarios elegantly |
| `jit` | Speed without rewriting in C++ |
| Apache-2.0 | Generally friendly (verify) |
| Composability | Gradients of nontrivial functionals |

---

## Weakness

| Weakness | Risk |
|----------|------|
| Purity constraints | Side effects / mutations break mental models |
| Ecosystem split | PyTorch vs JAX literacy tax |
| Error messages / debugging | Steeper than eager PyTorch for some |
| Moving research APIs | Pin aggressively |
| Easy to over-engineer | Differentiable everything ≠ better forecasts |

> **WARNING**
> Differentiating through a misspecified market simulator can produce confident nonsense with beautiful gradients.

---

## License (careful)

- **Commonly cited:** Apache-2.0.
- Verify NOTICE/LICENSE on pin; track XLA/toolchain terms when distributing.
- See [license-analysis.md](22-open-source/license-analysis).

---

## Three levels of use

### Level 1 — Simple

Use JAX only for small pure functions where autograd clearly helps (e.g., calibrating a toy model); keep main ML in sklearn/PyTorch unless committed.

### Level 2 — Practical

- Decide **one** primary accelerator framework for the team.
- Isolate JAX experiments in clearly marked research packages.
- Snapshot versions; JAX+XLA stacks can be brittle across machines.

### Level 3 — Deep

- Pathwise / adjoint sensitivity experiments for research (Glasserman, 2003, context)—validate against finite differences.
- Large `vmap` Monte Carlo post-processors—ensure RNG streams are disciplined.
- Prefer functional purity in RB numerical cores inspired by JAX even if implementation later moves to Rust.

---

## Architecture lessons

1. **Transforms as design idea:** pure functions + explicit randomness keys.
2. **Don’t run dual DL stacks** without an ADR.
3. **Rust may still win** heavy MC (ADR-005); JAX is research leverage, not destiny.
4. **GS Quant lesson (architecture only):** clear separation of pure analytics vs side-effecting I/O—JAX culture rhymes with that.

---

## Robber Baron integration potential

| Area | Potential |
|------|-----------|
| Research prototypes | Experimental |
| Production core | Uncertain — ADR required |
| Teaching functional numerics | Medium |

---

## What NOT to duplicate

- Another XLA frontend
- Parallel autograd runtime “for options Greeks only”

---

## Relevance

**Experimental / selective.** High intellectual leverage; not assumed in the default stack slogan.

Related: [pytorch.md](22-open-source/pytorch), [numpy.md](22-open-source/numpy), [`../11-monte-carlo/`](../11-monte-carlo/).

---

## References (pointers)

- Bradbury, J., et al. — JAX project publications / documentation (OFFICIAL-DOCUMENTATION; cite versioned docs).
- Glasserman, P. (2003). *Monte Carlo Methods in Financial Engineering* — sensitivity estimation context.
