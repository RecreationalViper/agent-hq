# Head Trader - 2026-12-04

> Weekly supervisor review of the paper-trading desk (day-trader skill). Practice money only. Not investment advice.

**## Summary**  
Desk is modestly up (+0.37%) but leaking risk by holding pre‑stop positions and breaching the stock‑cap discipline.

**## Strengths**  
- **Process adherence**: All new entries on 12‑03 were sized $5 with explicit 10 % stops, respecting the $0.5 risk limit.  
- **Regime awareness**: Shifted to safe‑haven assets (GLD, IEF) as yields rose and VIX stayed elevated.  
- **Benchmark outperformance**: +0.37% vs SPY ‑3.26% over the period.  
- **Risk‑manager gate‑keeping**: Prevented COST addition that would have broken the 40 % stock ceiling.

**## Weaknesses / Leaks**  
1. **Legacy positions without active stops** – AMZN and COST still run on “default 8 % stop (bought before stops existed)”. Their current stop distances (≈5 % for AMZN, ≈12 % for COST) are not enforced, exposing the desk to larger R‑multiple losses.  
2. **Stock‑cap breach** – After the 12‑03 buys the stock allocation rose to 60 % of budget (AMZN 10 % + COST 21 % + new stock trades = 31 %). The rule “maxStockPct = 40 %” was ignored, forcing a manual trim of AMZN.  
3. **Stop‑pct range misuse** – Default stop set to 10 % on new trades, but config allows 2‑15 %. The 10 % stop is wider than the 8 % maxRiskPct (2 % of equity) permits; actual risk per trade is $0.5, but the stop‑distance is oversized, reducing R‑multiple expectancy.  
4. **No explicit invalidation for legacy stops** – Without a numeric price level, the system cannot auto‑liquidate when the stop is hit, relying on manual monitoring.

**## Specific Fixes**  
- **trading.json → “defaultStopPct”**: Change from 8 % to **5 %** for all new trades to align stop distance with the 2 % maxRiskPct (risk = 5 % × 2 % = 0.1 % of equity per trade).  
- **Add rule “enforceStopOnAllPositions”: true** – forces the execution engine to generate a numeric stop price for any position lacking one, using the tighter 5 % stop or the 50‑day SMA whichever is tighter.  
- **Update “maxStockPct”** to **30 %** and add “stockCapEnforcement”: true so the compliance layer rejects any stock‑side order that would push the aggregate stock allocation above the limit.  
- **Create “legacyStopRecalc” routine** that, at the start of each trading day, recalculates stops for all pre‑stop positions (AMZN, COST) to the tighter 5 % or SMA rule and writes them to the position record.

**## Priority**  
1. **Implement “enforceStopOnAllPositions”** and run the “legacyStopRecalc” today – eliminates manual stop monitoring.  
2. **Tighten defaultStopPct to 5 %** and adjust maxRiskPct if needed – improves R‑multiple expectancy.  
3. **Activate stock‑cap enforcement (maxStockPct = 30 %)** – prevents future over‑allocation and forced trims.
