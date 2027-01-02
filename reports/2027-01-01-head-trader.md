# Head Trader - 2027-01-01

> Weekly supervisor review of the paper-trading desk (day-trader skill). Practice money only. Not investment advice.

## Summary
The desk is outperforming a weak benchmark (-1.76% vs SPY -3.94%), but returns stem from cash drag rather than alpha, while maintaining 90% allocation in a backtested negative-expectancy strategy.

## Strengths
- **Clean Invalidations:** All eight holdings now feature explicit technical invalidation levels (e.g., 20-day or 50-day MA closes).
- **Disciplined Execution:** Clean profit-trim on AMZN (+3.27% result) while keeping trade sizing controlled.
- **Relative Outperformance:** Diversification into Treasuries and REITs insulated the portfolio from broader equity market drawdowns.

## Weaknesses / Leaks
- **What happened vs. What should have happened:** The desk stayed 90% invested while 10-year Treasury yields topped 5.06% and core inflation stayed high (3.41%). The desk should have raised cash and defensive posture given macro rate headwinds.
- **Edge Assessment:** Live history (7 weeks) is too short to prove live edge statistically, but the backtest (-2.19% vs SPY +23.96%, 45% win rate) confirms the core momentum strategy lacks positive expectancy.
- **Position Dilution:** Sizing single assets at 4% (VTI) creates operational noise without driving portfolio performance.

## Specific Fixes
- **`trading.json` config changes:**
  - Lower `defaultStopPct` from `8` to `5` to tighten risk on index entries.
  - Lower `maxFundPct` from `60` to `40` to force cash accumulation during adverse macro regimes.
- **CIO Prompt rule:** Add constraint: *"Minimum position size is 10% of total budget. No micro-allocations below 10%."*

## Priority
1. **Cut Losing Micro-Positions:** Liquidate the 4% VTI position to consolidate capital into cash.
2. **Strict Invalidation Enforcement:** Exit VWO immediately if price closes below its 50-day moving average (-3.32% change since bought).
3. **Macro Rate Guardrail:** Pause all new equity index entries while the 10-year Treasury yield trades above 5.0%.
