# Computational Provenance

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`reproducibility.md`](16-research/reproducibility), [`local-compute.md`](16-research/local-compute), [`../18-compute-economics/compute-metering.md`](../18-compute-economics/compute-metering.md)

---

## Simple View

**Computational provenance** records *what code*, *what data*, *what config*, *what environment*, and *what machine class* produced an artifact—and how much compute it consumed.

---

## Practical View — Record fields (intent)

```text
Provenance {
  git_commit,
  dirty_tree: bool,          # confirmatory runs should be clean
  config_hash,
  data_snapshot_ids[],
  container_or_env_id,
  os_arch,
  cpu_gpu_class,
  seeds[],
  start_end_times,
  resource_usage,            # for metering later
  exit_code
}
```

> **WARNING**
> Do not embed secrets, private IPs, or credentials in provenance logs. See [`../26-policies/security-and-secrets.md`](../26-policies/security-and-secrets.md).

---

## Mathematical View

Provenance is a witness \(w\) such that recomputation \(R(w)\) targets equality with archived digests.

---

## Related pages

- [`observability.md`](16-research/observability)  
- [`research-hardware.md`](16-research/research-hardware)  

---

*Show the kitchen—not only the plated dish.*
