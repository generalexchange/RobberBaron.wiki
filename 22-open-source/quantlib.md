# QuantLib

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** **BSD-3-Clause / modified BSD** (per quantlib.org / project LICENSE) — still **verify the pinned version** before vendoring  
> **Stack position:** Domain quantitative library for pricing, curves, calendars (selective integration)

---

## Simple View

QuantLib is a mature open-source library for **quantitative finance building blocks**: calendars, day counters, yield curves, option engines, term structures, and related numerical methods—primarily C++ with SWIG bindings (including Python).

Robber Baron should **integrate selectively**: use QuantLib where reinvention is malpractice (schedules, many vanilla pricers); keep RB-owned layers for ML forecasts, Monte Carlo research protocols, and validation (ADR-002, ADR-007).

> **IMPORTANT**
> QuantLib pricing under a risk-neutral engine is not a Robber Baron **forecast**. Do not confuse \(Q\)-measure valuation with \(P\)-measure predictive distributions.

---

## Purpose

QuantLib (Ametrano, Ballabio, and the QuantLib community; multi-decade project) provides:

- Market conventions: calendars, business-day adjustments, day counts
- Instruments and pricing engines (analytic, trees, FD, MC—varies by product)
- Term structures and smile/vol helpers
- A shared language for derivatives engineering

It is the standing answer to “should we write our own date library for bonds/options?” → usually **no**.

---

## Strength

| Strength | Robber Baron angle |
|----------|-------------------|
| Conventions depth | Avoid DIY day-count bugs |
| Battle-tested engines | Vanilla/exotics coverage varies but broad |
| Python bindings | Fits research stack |
| Modified BSD | Permissive enough for many integrations (verify) |
| Community / textbooks | Aligns with Hull-style pedagogy + practitioner work |

---

## Weakness

| Weakness | Risk |
|----------|------|
| Steep learning curve | Easy to mis-wire term structures |
| Binding friction | SWIG idiosyncrasies; version skew |
| Not ML-native | No purged CV, no feature store |
| Performance tuning | Heavy MC may still move to Rust (ADR-005) |
| False authority | “QuantLib price” ≠ executable edge |

> **WARNING**
> Calibrating QuantLib engines to mids and then backtesting “cheap options” without costs, discrete hedging error, and fill models is a classic fantasy P&L.

---

## License (careful)

| Fact | Detail |
|------|--------|
| Documented for this pass | **Modified BSD / BSD-3-Clause** family as stated by QuantLib project materials |
| Policy | Read `LICENSE.TXT` for the exact version vendored or linked |
| Attribution | Retain copyright notices |
| Not legal advice | Counsel when productizing |

Anchored also in [license-analysis.md](22-open-source/license-analysis) and [comparison-matrix.md](22-open-source/comparison-matrix).

---

## Three levels of use

### Level 1 — Simple

Use QuantLib calendars/day counts for schedule generation; price a European option with a documented engine as a **reference check**.

### Level 2 — Practical

- Build curves with explicit as-of dates; freeze market quotes used in calibration artifacts.
- Separate **valuation snapshots** from **predictive MC** under forecast distributions.
- Prefer QuantLib for vanilla bookkeeping; prefer RB MC research for uncertainty narratives tied to ML forecasts.

### Level 3 — Deep

- Map instrument IDs between Floppydisk market state and QuantLib constructors.
- Decide which engines are “reference” vs “production candidate” via ADR.
- Hybrid: ML forecast → distribution over underlyings/vol → QuantLib or RB engine for structure P&L—measure honesty required.

---

## Architecture lessons

1. **Reuse conventions; own research claims.**
2. **Domain objects** (index, quote, handle patterns) teach why loose dicts fail—parallel to lessons from GS Quant’s public design (architecture reference only; **not affiliated with Goldman Sachs**).
3. **Bindings are an API boundary**—pin versions; test golden values.
4. **Don’t wrap QuantLib and pretend the wrapper is the alpha.**

---

## Robber Baron integration potential

| Area | Potential |
|------|-----------|
| Calendars / schedules / day counts | High selective |
| Vanilla pricing reference | High selective |
| Full replacement of RB MC research | No |
| Strategy selection / validation | No — RB-owned |

---

## What NOT to duplicate

- Day-count and calendar libraries
- Yet another Black–Scholes closed form without tests against QuantLib
- Partial reimplementation of curve bootstrapping “to be cleaner” without proven need

---

## Relevance

**High selective.** Essential reference dependency candidate for derivatives correctness; not the whole of Robber Baron.

Related: [`../09-options/`](../09-options/), [`../11-monte-carlo/`](../11-monte-carlo/), [gs-quant-case-study.md](22-open-source/gs-quant-case-study), ADR-002 / ADR-007.

---

## References (pointers)

- QuantLib project site: https://www.quantlib.org (OFFICIAL-DOCUMENTATION; license statements).
- Ballabio, L., et al. — QuantLib community authorship (cite specific docs/papers when quoting).
- Hull, J. C. — *Options, Futures, and Other Derivatives* (TEXTBOOK pedagogy companion).
- Black, F., & Scholes, M. (1973); Merton, R. C. (1973) — primary pricing lineage.
