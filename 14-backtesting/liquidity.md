# Liquidity

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`slippage.md`](14-backtesting/slippage), [`transaction-costs.md`](14-backtesting/transaction-costs), [`../12-risk/liquidity-risk.md`](../12-risk/liquidity-risk.md), [`../03-market-data/market-microstructure.md`](../03-market-data/market-microstructure.md)

---

## Simple View

**Liquidity** is the market’s willingness to absorb your trade without unacceptable price concession or fill failure. Backtests that ignore liquidity silently assume infinite depth at the last print.

> **IMPORTANT**
> Capacity is part of the scientific claim. “Works at \$10k notionals” is not the same experiment as “works at \$10M.”

---

## Practical View

### Liquidity dimensions for research

| Dimension | Question |
|-----------|----------|
| Depth | How much size at near-touch? |
| Resilience | How fast does the book refill? |
| Immediacy | Can you trade *now*? |
| Tightness | How wide is the spread? |
| Continuity | Gaps, halts, auctions |

### Backtest controls (PLANNED)

- Max participation rate caps  
- ADV filters in universe construction  
- Skip / partial-fill policies when size exceeds limits  
- Options: open interest and volume filters for strikes  
- Stress: widen spreads and cut ADV by scenario factors

### Failure signatures

- Strategy “alpha” concentrates in illiquid names  
- Turnover explodes on thin names  
- Multi-leg options assume simultaneous fills at mid  

> **WARNING**
> Survivorship and liquidity interact: dead thin names vanish from naive databases, flattering apparent liquidity of the survivors.

---

## Mathematical View

Let admissible trade size be constrained by

\[
|q_t| \le \pi^{\max} \cdot V_t,
\]

where \(V_t\) is a volume measure (e.g. ADV) and \(\pi^{\max}\) a participation cap. If the unconstrained optimizer chooses \(q^\star_t\) violating the cap, the executable policy is a projection \(q_t = \Pi(q^\star_t)\). Ignoring \(\Pi\) overstates achievable \(\mathbb{E}[r^{\mathrm{net}}]\).

Liquidity risk can be encoded as a penalty in the objective or as hard constraints—see [`../13-portfolio/optimization.md`](../13-portfolio/optimization.md).

---

## Robber Baron use case (PLANNED)

**Intent:** Strategy evaluation reports include a **capacity envelope** (qualitative tiers or participation curves)—not a single fake “max AUM” marketing number without methodology.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`execution-model.md`](14-backtesting/execution-model)  
- [`failure-modes.md`](14-backtesting/failure-modes)  
- [`../15-model-validation/economic-validation.md`](../15-model-validation/economic-validation.md)  

---

*Infinite liquidity is a modeling error, not a market feature.*
