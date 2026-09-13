# Configuration (PLANNED)

> **Status:** PLANNED conventions  
> **As of:** documentation pass 2026-09  
> **Implementation:** No config loaders, schema files, or secret managers exist in-repo yet.

---

## Goals

Configuration should make research **reproducible** and deployments **safe**:

- Separate code from environment-specific values  
- Record the config hash inside every `ResearchResult`  
- Keep secrets out of git and out of research notebooks committed to the repo  

---

## Planned hierarchy (highest wins)

1. Hard-coded safe defaults in library code  
2. Packaged example configs (non-secret)  
3. User / deployment config files  
4. Environment variables  
5. Explicit CLI / API overrides for a single run  

Document the final precedence in code when implemented; do not silently change it.

---

## Illustrative config surface

```toml
# ILLUSTRATIVE — file does not exist in repo today
[project]
name = "robber-baron-research"
as_of_timezone = "UTC"

[data]
provider = "floppydisk"          # EXTERNAL
point_in_time = true

[monte_carlo]
default_paths = 10000
seed = 42

[risk]
var_level = 0.99

[logging]
level = "INFO"
```

---

## Secret boundaries

| Allowed in git | Never in git |
|----------------|--------------|
| Example configs with fake values | API keys, tokens, passwords |
| Schema docs | Customer identifiers tied to live accounts |
| Feature flags defaults | Brokerage credentials |
| Tolerance tables for parity | Cloud account secrets |

Use OS keychains / cloud secret managers / CI secret stores when implementation begins. Document the mechanism—do not paste real credentials into markdown.

---

## Research reproducibility fields (PLANNED)

Every research run should persist:

- Config snapshot (redacted)  
- Code version / commit hash  
- Dependency lock hash  
- Data as-of timestamps and dataset versions  
- RNG seeds  

---

## Anti-patterns

- Reading secrets from world-readable files in the working tree  
- Different silent defaults in notebook vs service  
- “Prod” configs committed “temporarily”  
- Claiming Floppydisk connectivity without EXTERNAL contract docs  

---

## Related docs

- [security.md](19-developer/security)  
- [api.md](19-developer/api)  
- [`../02-floppydisk/`](../02-floppydisk/)  

---

*Planned configuration conventions for Robber Baron.*
