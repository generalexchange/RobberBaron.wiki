# Rho

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Rho** measures sensitivity to **interest rates**. For equity options, rho is often secondary to delta/vega—but for long-dated options, deep ITM options, and rates-sensitive underliers, it matters. FX options have distinct rho / phi (domestic/foreign rate) exposures.

---

## Practical View

| Context | Why rho matters |
|---------|-----------------|
| LEAPs | Long \(\tau\) amplifies carry |
| Deep ITM European calls | Behave like financed stock |
| Curve shape | Parallel \(r\) bump vs key-rate bumps |
| Borrow / funding | Effective \(r\) ≠ policy rate |

```mermaid
flowchart LR
  r[Rate bump] --> Disc[Discounting + drift]
  Disc --> V[Option value]
  V --> Rho[ρ]
```

> **RESEARCH NOTE**
> Robber Baron should prefer **bucketed rate sensitivities** over a single rho number for multi-year claims (**PLANNED**).

---

## Mathematical View

\[
\rho = \frac{\partial V}{\partial r}.
\]

BS European:

\[
\rho_{\mathrm{call}} = K\tau e^{-r\tau} N(d_2),\qquad
\rho_{\mathrm{put}} = -K\tau e^{-r\tau} N(-d_2).
\]

With dividend yield, also define sensitivity to \(q\) (sometimes called **phi** / dividend rho):

\[
\frac{\partial C}{\partial q} = -\tau S e^{-q\tau} N(d_1).
\]

---

## Related

- [greeks.md](09-options/greeks) · [black-scholes.md](09-options/black-scholes)  
