import { useCallback, useState, useRef } from "react";
import { getETFData } from "../../data/etfHoldings";
import { fetchQuote } from "../../lib/finnhub";

export default function PositionRow({ position, onUpdate, onRemove, apiKey }) {
  const { id, ticker, shares, avgCost, currentPrice, type, date } = position;
  const [priceLoading, setPriceLoading] = useState(false);
  const [priceError, setPriceError] = useState(null);
  const lastFetched = useRef("");

  const handleChange = useCallback(
    (field) => (e) => {
      let val = e.target.value;
      if (field === "ticker") val = val.toUpperCase().slice(0, 6);
      onUpdate(id, field, val);
    },
    [id, onUpdate]
  );

  const handleTickerBlur = useCallback(async () => {
    const symbol = ticker.trim().toUpperCase();
    if (!symbol || !apiKey || symbol === lastFetched.current) return;

    setPriceError(null);
    setPriceLoading(true);
    try {
      const quote = await fetchQuote(symbol, apiKey);
      if (quote) {
        onUpdate(id, "currentPrice", String(quote.price));
        lastFetched.current = symbol;
      }
    } catch (err) {
      setPriceError(err.message);
    } finally {
      setPriceLoading(false);
    }
  }, [ticker, apiKey, id, onUpdate]);

  const etfData = type === "etf" && ticker ? getETFData(ticker) : null;

  return (
    <div className="rounded-xl border border-[var(--color-dark-border)] bg-[var(--color-dark-700)] p-3">
      <div className="flex items-end gap-2 flex-wrap">
        <div className="w-20 min-w-[5rem]">
          <label className="mb-1 block text-[10px] font-medium text-gray-400 uppercase tracking-wider">
            Symbol <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={ticker}
            onChange={handleChange("ticker")}
            onBlur={handleTickerBlur}
            placeholder="AAPL"
            className="w-full rounded-lg border border-[var(--color-dark-border)] bg-[var(--color-dark-800)] px-3 py-2 text-sm font-medium text-white uppercase placeholder-gray-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 focus:outline-none transition-colors"
          />
        </div>

        <div className="w-[4.5rem]">
          <label className="mb-1 block text-[10px] font-medium text-gray-400 uppercase tracking-wider">
            Shares <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={shares}
            onChange={handleChange("shares")}
            placeholder="100"
            className="w-full rounded-lg border border-[var(--color-dark-border)] bg-[var(--color-dark-800)] px-2.5 py-2 text-sm text-white placeholder-gray-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 focus:outline-none transition-colors"
          />
        </div>

        <div className="w-[5.5rem]">
          <label className="mb-1 block text-[10px] font-medium text-gray-400 uppercase tracking-wider">
            Avg Cost $ <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            inputMode="decimal"
            value={avgCost}
            onChange={handleChange("avgCost")}
            placeholder="50.00"
            className="w-full rounded-lg border border-[var(--color-dark-border)] bg-[var(--color-dark-800)] px-2.5 py-2 text-sm text-white placeholder-gray-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 focus:outline-none transition-colors"
          />
        </div>

        <div className="w-[5.5rem] relative">
          <label className="mb-1 block text-[10px] font-medium text-gray-400 uppercase tracking-wider">
            Cur. Price $ <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              inputMode="decimal"
              value={currentPrice}
              onChange={handleChange("currentPrice")}
              placeholder="245.00"
              className={`w-full rounded-lg border bg-[var(--color-dark-800)] px-2.5 py-2 text-sm text-white placeholder-gray-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 focus:outline-none transition-colors ${
                priceLoading
                  ? "border-indigo-500/50"
                  : priceError
                    ? "border-red-500/50"
                    : lastFetched.current === ticker.trim().toUpperCase() && currentPrice
                      ? "border-emerald-500/30"
                      : "border-[var(--color-dark-border)]"
              }`}
            />
            {priceLoading && (
              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-indigo-500/30 border-t-indigo-400" />
              </div>
            )}
          </div>
        </div>

        <div className="w-[4.5rem]">
          <label className="mb-1 block text-[10px] font-medium text-gray-400 uppercase tracking-wider">
            Type <span className="text-red-400">*</span>
          </label>
          <select
            value={type}
            onChange={handleChange("type")}
            className="w-full rounded-lg border border-[var(--color-dark-border)] bg-[var(--color-dark-800)] px-2 py-2 text-sm text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 focus:outline-none transition-colors appearance-none"
          >
            <option value="stock">Stock</option>
            <option value="etf">ETF</option>
          </select>
        </div>

        <div className="w-[8.5rem]">
          <label className="mb-1 block text-[10px] font-medium text-gray-400 uppercase tracking-wider">
            Date <span className="text-red-400">*</span>
          </label>
          <input
            type="date"
            value={date}
            onChange={handleChange("date")}
            className="w-full rounded-lg border border-[var(--color-dark-border)] bg-[var(--color-dark-800)] px-2.5 py-2 text-sm text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 focus:outline-none transition-colors [color-scheme:dark]"
          />
        </div>

        <button
          onClick={() => onRemove(id)}
          className="mb-0.5 flex-shrink-0 rounded-lg p-2 text-gray-500 transition-colors hover:bg-red-500/10 hover:text-red-400"
          title="Remove"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
          </svg>
        </button>
      </div>

      {etfData && (
        <div className="mt-2 flex items-center gap-1.5 text-xs text-indigo-400">
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          Look-through: {etfData.totalHoldings} holdings ({etfData.name})
        </div>
      )}
      {type === "etf" && ticker.length >= 2 && !etfData && (
        <div className="mt-2 flex items-center gap-1.5 text-xs text-amber-400">
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
          </svg>
          No look-through data — treated as single position
        </div>
      )}
      {priceError && (
        <div className="mt-2 flex items-center gap-1.5 text-xs text-red-400">
          <svg className="h-3.5 w-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
          </svg>
          {priceError}
        </div>
      )}
    </div>
  );
}
