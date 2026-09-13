# Client SDK (PLANNED)

> **Status:** PLANNED only  
> **As of:** documentation pass 2026-09  
>
> There is **no** published Robber Baron SDK (Python, TypeScript, Rust, or otherwise). Do not search PyPI/npm for an official package expecting a working engine client from this project today.

---

## Purpose (future)

Provide ergonomic, typed clients that:

- Speak the future API contracts ([api.md](19-developer/api))  
- Enforce as-of / point-in-time parameters in method signatures  
- Download and cache research artifacts reproducibly  
- Fail loudly on schema mismatch  

---

## Planned SDK flavors

| SDK | Primary users | Notes |
|-----|---------------|-------|
| Python | Researchers, notebooks | First priority when APIs exist |
| TypeScript | General.exchange (EXTERNAL) integration | Downstream product glue |
| Rust | High-throughput workers | Optional; may be thin wrappers |

---

## Design sketch (illustrative)

```python
# ILLUSTRATIVE — not installable today
from robber_baron import Client  # does not exist yet

client = Client.from_config("~/.robber_baron/config.toml")
result = client.research.evaluate(
    strategy="iron_condor",
    as_of="2024-06-28T20:00:00Z",
    mc_paths=50_000,
)
```

This snippet is **fiction for interface shape**. It must not be treated as a working example.

---

## SDK non-goals

- Embedding brokerage order entry  
- Shipping vendor market data inside the SDK  
- Hiding Monte Carlo uncertainty behind a single “trade now” boolean  
- Bundling GS Quant or QuantLib as if they were Robber Baron  

---

## Versioning (PLANNED)

- SDK major version tracks breaking API schema changes  
- Document minimum engine version compatibility  
- Provide migration notes—not silent field renames  

---

## Related docs

- [api.md](19-developer/api)  
- [getting-started.md](19-developer/getting-started)  
- [`../22-open-source/gs-quant.md`](../22-open-source/gs-quant.md) (packaging lessons, not affiliation)  

---

*Planned SDK documentation. No SDK ships today.*
