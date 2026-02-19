# 📈 351 Exchange Eligibility Calculator

*Internal documentation · Last updated February 2026*

> 💡 **What is this?**
> A web-based calculator that helps investors determine if their portfolio qualifies for a tax-free Section 351 exchange into an ETF, and estimates how much in capital gains taxes they can defer.

---

## What is a Section 351 Exchange?

Under IRS Section 351, investors can **transfer appreciated stocks into a newly created ETF** in exchange for ETF shares — without triggering capital gains taxes. Instead of selling (and paying tax on the gains), you swap your stocks for diversified ETF shares, and the tax bill is **deferred** until you eventually sell the ETF.

> ✅ **The benefit:** You go from a concentrated stock position to a diversified ETF — without paying a penny in taxes today. Your original cost basis carries over to the new ETF shares.

### Real-world example

Sarah holds 1,000 shares of AAPL she bought at $50/share. Today it trades at $245. If she sells outright:

| Line Item | Amount |
| --- | --- |
| Current Market Value | **$245,000** |
| Cost Basis (1,000 × $50) | $50,000 |
| Unrealized Gain | **$195,000** |
| Capital Gains Tax @ 23.8% | **$46,410** |

With a 351 exchange, Sarah contributes her AAPL shares to the new ETF and receives ETF shares worth $245,000. She pays **$0 in tax today**. The $46,410 tax bill is deferred.

---

## How the Calculator Works

The calculator does two things:

1. **Verifies diversification** — checks if the portfolio meets IRS requirements (the 25/50 rule)
2. **Estimates tax deferral** — calculates how much capital gains tax you avoid by doing a 351 exchange instead of selling

### Calculator Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   ENTER     │     │  CALCULATE  │     │  ETF LOOK-  │     │   25/50     │     │  TAX DEFER  │
│  HOLDINGS   │ ──► │  GAIN PER   │ ──► │  THROUGH    │ ──► │  DIVERSIF.  │ ──► │  ESTIMATE & │
│             │     │  POSITION   │     │  ANALYSIS   │     │  TEST       │     │  ELIGIBILITY│
│  Symbol     │     │             │     │             │     │             │     │             │
│  Shares     │     │  Mkt Value  │     │  Decompose  │     │  No issuer  │     │  Per-pos    │
│  Avg Cost   │     │  = Shares × │     │  ETFs into  │     │  > 25%      │     │  tax saved  │
│  Cur Price  │     │  Cur Price  │     │  underlying │     │  Top 5      │     │  with ST/LT │
│  Type       │     │             │     │  stocks     │     │  ≤ 50%      │     │  rates      │
│  Date       │     │  Cost Basis │     │             │     │             │     │             │
│             │     │  = Shares × │     │  Combine    │     │  PASS or    │     │  Total $    │
│             │     │  Avg Cost   │     │  with direct│     │  FAIL       │     │  deferred   │
│             │     │             │     │  holdings   │     │             │     │             │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
    INPUT            COST vs PRICE        DECOMPOSE          IRS RULES            RESULT
```

---

## Input Fields

For each holding, the user enters:

| Field | Description | Example |
| --- | --- | --- |
| **Symbol** | Stock or ETF ticker | AAPL |
| **Shares** | Number of shares held | 1,000 |
| **Avg Cost $** | Original purchase price per share (cost basis) | $50.00 |
| **Cur. Price $** | Today's market price per share | $245.00 |
| **Type** | Stock or ETF (affects diversification calculation) | Stock |
| **Date** | Acquisition date (determines short-term vs long-term tax rate) | 01/15/2020 |

> ⚠️ **Why both Avg Cost and Current Price?**
> The *difference* between them is the whole point. Avg Cost is what you paid. Current Price is what it's worth now. The gap = your unrealized gain = the tax you'd owe if you sold. A 351 exchange defers that tax.

---

## The 25/50 Diversification Rule

The IRS requires that the contributed portfolio meets **RIC diversification standards** before a 351 exchange qualifies for tax-free treatment:

| Rule | Requirement | What it means |
| --- | --- | --- |
| **25% Rule** | No single issuer > 25% of total portfolio value | You can't have too much in one company |
| **50% Rule** | Top 5 issuers combined ≤ 50% of total portfolio value | You can't be concentrated in just a few names |

### ETF Look-Through

If your portfolio holds ETFs (like SPY or QQQ), the IRS doesn't treat them as a single position. Instead, it **looks through** to the underlying stocks inside the ETF.

> 🔍 **Example:** You hold $300,000 in SPY. Apple is 6.63% of SPY. Your effective Apple exposure = $300,000 × 6.63% = **$19,890**. If you also hold $50,000 in AAPL directly, your total Apple exposure is $69,890, and this combined figure is what gets tested against the 25% limit.

### Supported ETFs (built-in look-through data)

| ETF | Name | Holdings |
| --- | --- | --- |
| `SPY` | SPDR S&P 500 ETF Trust | 504 |
| `QQQ` | Invesco QQQ Trust | 104 |
| `VOO` | Vanguard S&P 500 ETF | 518 |
| `VTI` | Vanguard Total Stock Market ETF | 3,525 |
| `IWM` | iShares Russell 2000 ETF | 1,945 |
| `DIA` | SPDR Dow Jones Industrial Average ETF | 30 |

ETFs not in this list are treated as a single position (with a warning shown to the user).

---

## Tax Deferral Calculation

The tax deferral represents the **capital gains tax you would owe if you sold**, but instead get to defer by doing a 351 exchange. Calculated per position:

### Step 1 — Unrealized Gain

```
Unrealized Gain = (Shares × Current Price) - (Shares × Avg Cost)
```

Only positive gains are taxable. Losses are ignored for this calculation.

### Step 2 — Determine Tax Rate

Based on the **acquisition date**:
- Held > 1 year → **Long-term**
- Held ≤ 1 year → **Short-term**

### Step 3 — Tax Deferred per Position

```
Tax Deferred = Unrealized Gain × Tax Rate
```

### Step 4 — Total Tax Deferral

```
Total = Sum of all per-position deferrals
```

### Tax Rates Used

| Holding Period | Classification | Federal Rate | NIIT | Combined |
| --- | --- | --- | --- | --- |
| > 1 year | **Long-term** | 20% | 3.8% | **23.8%** |
| ≤ 1 year | **Short-term** | 37% | 3.8% | **40.8%** |

> 📝 **Note:** These are the maximum federal rates. Actual rates depend on the investor's income bracket. State taxes are not included. The 3.8% NIIT (Net Investment Income Tax) applies to taxpayers with income above $200,000 (single) or $250,000 (married).

---

## Technical Architecture

| Layer | Technology |
| --- | --- |
| Framework | React 19 + Vite |
| Styling | Tailwind CSS v4 |
| State | React hooks (useState, useMemo, useCallback) |
| ETF Data | Static JSON (top 10 holdings per ETF + residual weight) |
| API Calls | None — fully client-side, no backend |

### Key Files

| File | Purpose |
| --- | --- |
| `src/lib/calculator.js` | Core engine: per-position gain calc, look-through algorithm, 25/50 rule test, tax deferral with ST/LT rates |
| `src/data/etfHoldings.js` | Static ETF holdings data (SPY, QQQ, VOO, VTI, IWM, DIA) + ticker-to-issuer map (~80 tickers) |
| `src/hooks/usePortfolio.js` | Position CRUD state management + portfolio name |
| `src/hooks/useEligibility.js` | Memoized calculation results derived from positions |
| `src/components/PortfolioForm/` | Input form: position rows, add/clear/calculate buttons |
| `src/components/Results/` | Results display: tax summary, eligibility badge, rule cards, issuer breakdown table |

### Issuer Consolidation

Multiple tickers can map to the same issuer. For example, `GOOGL` and `GOOG` both map to "Alphabet Inc.", and `BRK.A` / `BRK.B` both map to "Berkshire Hathaway Inc." The calculator uses a `TICKER_TO_ISSUER` map so that when the same company appears via direct holdings and via multiple ETFs, their exposures aggregate correctly.

### The "Other" Bucket

We store the top 10 holdings per ETF. For SPY with 504 holdings, the remaining ~62% of weight goes into an "Other (SPY)" bucket. This bucket never triggers the 25% rule because each underlying position is individually tiny. It ensures the full 100% of the ETF's value is accounted for.

---

## Limitations & Assumptions

- **No live prices** — users manually enter current price. A future version could integrate a market data API.
- **Static ETF data** — holdings weights are approximate and may become stale. Based on early 2026 data.
- **Maximum federal rates only** — the calculator uses 23.8% (LT) and 40.8% (ST) as top-bracket rates. Actual rates vary by income.
- **No state tax** — state capital gains taxes are not included.
- **Simplified look-through** — only top 10 ETF holdings are modeled individually; the rest are lumped into "Other."
- **No 80% control test** — the calculator checks the 25/50 rule but does not verify the 80% ownership control requirement for the receiving ETF.

> ⚠️ **Disclaimer:** This tool is for educational and planning purposes only. It does not constitute tax, legal, or investment advice. Always consult a qualified tax professional before proceeding with any Section 351 exchange.

---

*351 Exchange Eligibility Calculator · Built with React + Vite + Tailwind CSS*
