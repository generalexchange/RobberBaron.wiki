# Code ↔ Documentation Mapping (PLANNED)

> **Status:** PLANNED mapping  
> **As of:** documentation pass 2026-09  
>
> **Important:** The code paths in the left column **do not exist in the repository yet**. They are reserved names for future scaffolding. If you `ls` them today, they should be absent.

---

## How to use this table

- Docs describe **intent and domain knowledge** now  
- Code columns become real during implementation  
- When code lands, update this file in the same PR  

---

## Planned module → docs

| Planned code path (ABSENT TODAY) | Documentation home | Notes |
|----------------------------------|--------------------|-------|
| `robber_baron/features/` | `docs/07-financial-machine-learning/features.md`, leakage/PIT docs | Must enforce as-of |
| `robber_baron/models/` | `docs/06-machine-learning/`, `docs/07-financial-machine-learning/` | Forecast ≠ oracle (ADR-008) |
| `robber_baron/forecasts/` | `docs/10-strategies/forecast-distributions.md` | Distributional outputs |
| `robber_baron/options/` | `docs/09-options/` | Model assumptions explicit |
| `robber_baron/strategies/` | `docs/10-strategies/` | Structure evaluation |
| `robber_baron/monte_carlo/` | `docs/11-monte-carlo/` | Uncertainty engine (ADR-007) |
| `robber_baron/risk/` | `docs/12-risk/` | Pathwise metrics |
| `robber_baron/portfolio/` | `docs/13-portfolio/` | Construction / exposure |
| `robber_baron/backtesting/` | `docs/14-backtesting/` | Honest fills / costs |
| `robber_baron/validation/` | `docs/15-model-validation/`, walk-forward docs | ADR-010 |
| `robber_baron/research/` | `docs/16-research/` | Result artifacts |
| `robber_baron/io/floppydisk/` | `docs/02-floppydisk/` | EXTERNAL adapter |
| `crates/rb_monte_carlo/` | `docs/11-monte-carlo/`, `docs/19-developer/rust.md` | Optional acceleration |
| `crates/rb_options_numeric/` | `docs/09-options/`, `docs/19-developer/rust.md` | Optional acceleration |
| `models/*.mlpackage` (future) | `docs/19-developer/coreml.md` | Conversion fidelity |
| `openapi/*.yaml` (future) | `docs/19-developer/api.md` | **No APIs yet** |
| `sdk/` (future) | `docs/19-developer/sdk.md` | **PLANNED only** |
| `tests/` (future) | `docs/19-developer/testing.md` | **No tests yet** |

---

## Domain docs without code owners yet

Many folders (`03-market-data`, `04-statistics`, `05-time-series`, `08-rag-cag`, `20-case-studies`, `21-literature`, …) are **knowledge and methodology**. They guide implementation but may never map 1:1 to a single package.

---

## Drift policy

If implementation chooses different path names:

1. Update this mapping  
2. Update [implementation-map.md](19-developer/implementation-map)  
3. Do not leave docs pointing at abandoned fictional paths as if current  

---

## Related docs

- [implementation-map.md](19-developer/implementation-map)  
- [documentation-system.md](19-developer/documentation-system)  
- [`../00-overview/current-state.md`](../00-overview/current-state.md)  

---

*Mapping between absent code paths and living documentation.*
