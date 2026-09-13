# Backtesting Frameworks (Survey)

> **Status:** RESEARCH survey  
> **As of:** documentation pass 2026-09  
> Licenses vary—**verify before vendoring** each project.  
> Robber Baron does **not** outsource research integrity to a retail backtester.

---

## Simple View

Open-source backtesting toolkits help people simulate order-like strategies on historical bars. They are useful for **engineering patterns** (event loops, commission hooks, broker adapters)—and dangerous when treated as proof of edge.

Robber Baron’s backtest philosophy lives in [`../14-backtesting/`](../14-backtesting/) and the case study [`../20-case-studies/the-perfect-backtest.md`](../20-case-studies/the-perfect-backtest.md): a backtest is a **protocol-bound historical simulation**, not a guarantee.

> **WARNING**
> A high Sharpe printed by a popular library under default costs is often a story about assumptions, not a discovery about markets.

---

## Purpose of this page

Survey the *category* so Robber Baron can:

1. Learn fill-model and event-loop ideas  
2. Avoid reinventing broker emulation nobody needs in core research  
3. Refuse to become a thin wrapper that inherits leakage-friendly defaults  

Named projects evolve quickly; this page intentionally avoids a false “definitive ranking” with invented scores.

---

## Category strengths

| Strength | Notes |
|----------|-------|
| Faster experimentation | Event-driven strategy sketches |
| Community examples | Especially equities bar strategies |
| Pluggable costs (sometimes) | Commission/slippage hooks exist in many kits |
| Broker integrations | Usually **out of scope** for RB engine core (General.exchange is EXTERNAL) |
| Educational value | Teaching fills vs signals |

---

## Category weaknesses (why RB still needs its own layer)

| Weakness | Impact on Robber Baron goals |
|----------|------------------------------|
| Options multi-leg realism often thin | Poor fit for RB strategy engine ambitions |
| PIT / fundamentals leakage not enforced | Silent look-ahead in “convenient” joins |
| Optimistic default costs | Fantasy P&L |
| Point-forecast culture | Weak support for forecast **distributions** → MC |
| Strategy = script | Hard to attach validation artifacts / model cards |
| Survivorship-naive universes | Inflated historical performance |
| Lookahead in resampling | Bars aligned incorrectly to decision time |

> **IMPORTANT**
> Robber Baron validation (ADR-010, purge/embargo ideas from López de Prado, 2018) is not optional sugar on top of a random BT library—it is the product filter.

---

## Practical View — Architecture lessons to steal

| Lesson | Application in RB (PLANNED) |
|--------|-----------------------------|
| Explicit clocks | Decision time vs fill time vs label time |
| Pluggable commission models | Conservative defaults; cost model IDs in artifacts |
| Artifact logging | Equity curves with config hashes (MLflow-class) |
| Separation of data feed vs broker | Floppydisk vs General.exchange |
| Event vs vectorized modes | Document which mode produced a claim |
| Warm-up periods | Explicit; don’t silently trade on incomplete windows |

### Mapping to RB pipeline

```text
Forecast distribution → Monte Carlo / scenarios → Strategy decision rule
        → Simulated execution under cost model → Risk & metrics → Validation report
```

Most OSS backtesters start at “strategy decision rule” with a point signal. That is **too late** for RB’s native mandate—and **too early** to trust without PIT data contracts.

---

## Deep View — Selection protocol if experimenting

When a contributor experiments with an external backtester:

1. Record **name, version, license file hash**.  
2. Write down default cost/slippage assumptions.  
3. State whether options, corporate actions, and short borrow are modeled.  
4. Test a known leakage trap (future return joined incorrectly)—does the tool make it easy or hard?  
5. Refuse to publish RB “results” that only exist inside that tool without a reproducible export.  
6. Prefer extracting patterns into RB designs over depending on the tool as identity.

### Named examples (non-exhaustive; **not endorsements**)

Projects in this category include various event-driven and vectorized frameworks that appear in public Python ecosystems over time (e.g., community tools in the spirit of Backtesting.py-class libraries, Zipline-class lineages, and broker-linked research stacks). **Names and licenses change; forks proliferate.**

Do **not** treat any single framework as endorsed by Robber Baron. Before use: verify license, maintenance status, and options/PIT limitations yourself.

---

## Integration potential

| Posture | Meaning |
|---------|---------|
| Study APIs | Encouraged |
| Optional experiment harness | Allowed with license hygiene |
| Core identity of Robber Baron | **Rejected** |
| Replacement for validation docs | **Rejected** |

## What NOT to duplicate blindly

- Entire broker emulators unrelated to research computation  
- UI-heavy trade journals as the scientific record  
- Default “infinite liquidity” fills  

## What NOT to outsource

- Leakage policy  
- Walk-forward definitions  
- Economic significance standards  
- Measure honesty (\(P\) vs \(Q\))  

---

## Relevance

**Medium** for engineering patterns; **low** as product identity.

Related: [`../14-backtesting/`](../14-backtesting/), [`../16-validation/`](../16-validation/), [license-analysis.md](22-open-source/license-analysis), [gs-quant-case-study.md](22-open-source/gs-quant-case-study) (declarative requests & provenance themes).

---

## References (pointers)

- López de Prado, M. (2018). *Advances in Financial Machine Learning* — backtest overfitting / CV hygiene.  
- White, H. (2000). A Reality Check for Data Snooping. *Econometrica*.  
- Bailey, D. H., et al. — backtest overfitting literature (cite exact titles when used in reports).  
- Robber Baron philosophy: [`../00-overview/philosophy.md`](../00-overview/philosophy.md).
