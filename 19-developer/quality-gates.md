# Quality Gates (PLANNED)

> **Status:** PLANNED merge/release policy  
> **As of:** documentation pass 2026-09  
>
> No CI pipelines or release automation exist yet. Gates below are **intent** for when code and CI land.

---

## Philosophy

Quality gates protect **research integrity** and **operational safety**, not vanity metrics. A green build that ships leakage-friendly joins is still a failure.

---

## Planned merge gates

| Gate | Intent |
|------|--------|
| Format / lint | Consistent style (`ruff`, `rustfmt`, etc. when chosen) |
| Type checks | Public surfaces typed |
| Unit + property tests | Fast suite required green |
| Leakage / PIT tests | Time-travel joins cannot silently succeed |
| Parity tests | If native/Core ML paths touched |
| Secret scan | Block obvious credentials |
| Doc label sanity | Don’t mark PLANNED features as IMPLEMENTED without code |

---

## Planned release gates (additional)

| Gate | Intent |
|------|--------|
| Integration contract tests | Against fakes / recorded fixtures |
| Migration notes | Breaking schema changes documented |
| Model card / research card presence | For shipped model artifacts |
| SBOM / dependency review | License and vulnerability awareness |
| Manual sign-off | High-risk numerical changes |

---

## Severity guide

| Severity | Example | Policy intent |
|----------|---------|---------------|
| Blocker | Look-ahead bug in feature join | Must fix before merge |
| High | Parity drift beyond epsilon | Fix or ADR + tighten tests |
| Medium | Missing docstring on public API | Fix in-PR or immediate follow-up |
| Low | Typo in internal comment | Non-blocking |

---

## Documentation as a gate

Because this repo is documentation-first today, **doc regressions matter**:

- Contradicting `current-state.md` without updating it  
- Introducing affiliation claims with Goldman Sachs  
- Adding fake benchmarks  
- Reproducing copyrighted textbook chapters  

These are review failures even before code exists.

---

## Related docs

- [testing.md](19-developer/testing)  
- [security.md](19-developer/security)  
- [`../00-overview/current-state.md`](../00-overview/current-state.md)  

---

*Planned quality gates for Robber Baron engineering.*
