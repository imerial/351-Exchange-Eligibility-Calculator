const BASE_URL = "https://finnhub.io/api/v1";

/**
 * Fetch the current stock price from Finnhub.
 * Returns { price, change, percentChange } or null on error.
 */
export async function fetchQuote(symbol, apiKey) {
  if (!symbol || !apiKey) return null;

  const url = `${BASE_URL}/quote?symbol=${encodeURIComponent(symbol.toUpperCase())}&token=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url);

  if (res.status === 401 || res.status === 403) {
    throw new Error("Invalid API key");
  }
  if (res.status === 429) {
    throw new Error("Rate limit exceeded — wait a moment and try again");
  }
  if (!res.ok) {
    throw new Error(`Finnhub error (${res.status})`);
  }

  const data = await res.json();

  // Finnhub returns c=0 for unknown tickers
  if (!data.c || data.c === 0) {
    throw new Error(`No price data for "${symbol}"`);
  }

  return {
    price: data.c,       // current price
    change: data.d,      // absolute change
    percentChange: data.dp, // percent change
    high: data.h,
    low: data.l,
    open: data.o,
    prevClose: data.pc,
  };
}
