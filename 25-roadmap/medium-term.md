# Medium-Term Roadmap

> **Status:** PLANNED intent. Not a schedule commitment.  
> **Brand:** Robber Baron  
> **Depends on:** [`near-term.md`](25-roadmap/near-term)

---

## Simple View

Medium-term builds the **quant loop**: features → models → forecasts → Monte Carlo / backtests → validation → ResearchResult archives.

---

## Practical View — Themes

| Theme | Docs home |
|-------|-----------|
| Event + vectorized backtests | [`../14-backtesting/`](../14-backtesting/) |
| MC uncertainty engine | [`../11-monte-carlo/`](../11-monte-carlo/), ADR-007 |
| Walk-forward harness | ADR-010, [`../15-model-validation/`](../15-model-validation/) |
| Verification tiers (automated subset) | [`../15-model-validation/verification.md`](../15-model-validation/verification.md) |
| Experiment registry v0 | [`../16-research/experiment-registry.md`](../16-research/experiment-registry.md) |
| Strategy engine sketch | [`../10-strategies/`](../10-strategies/) |
| Risk functionals on paths | [`../12-risk/`](../12-risk/) |
| Local compute ergonomics | [`../16-research/local-compute.md`](../16-research/local-compute.md) |

### Quality bar

- No promotion without baselines + cost stress  
- Reproducibility bundles required  
- Language: verification ≠ profit  

---

## Mathematical View

Medium-term targets faithful estimators of \(\Phi(\pi; P, \mathcal{D})\) under declared \(P\), plus MC approximation of path functionals.

---

## Related pages

- [`long-term.md`](25-roadmap/long-term)  
- [`research-backlog.md`](25-roadmap/research-backlog)  

---

*Make evaluation real before making it social.*
