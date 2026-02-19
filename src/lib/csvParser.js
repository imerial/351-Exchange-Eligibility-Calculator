import Papa from "papaparse";
import { isKnownETF } from "../data/etfHoldings";

const COLUMN_ALIASES = {
  ticker: ["ticker", "symbol", "sym", "tckr"],
  shares: ["qty", "shares", "quantity", "parvalue", "qtyparvalue"],
  avgCost: ["avgcost", "costpershare", "unitcost", "averagecost"],
  totalCost: ["costbase", "costlocal", "totalcost", "costbasis", "cost"],
  currentPrice: ["pricelocal", "price", "currentprice", "curprice", "marketprice", "lastprice"],
  marketValue: ["marketvaluebase", "marketvalue", "mktvalue", "mktval"],
  date: ["acqdate", "acquisitiondate", "date", "purchasedate", "tradedate"],
  accountId: ["account", "acct", "accountnumber", "lpaccount"],
  accountName: ["acctname", "accountname", "shareholder", "shareholdername"],
  cusip: ["cusip", "cins", "cusipcinsprimaryassetid"],
  description: ["description", "desc", "security", "securityname", "name"],
};

function normalizeHeader(header) {
  return header
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .trim();
}

export function detectColumnMapping(headers) {
  const mapping = {};
  const normalized = headers.map(normalizeHeader);

  for (const [field, aliases] of Object.entries(COLUMN_ALIASES)) {
    for (let i = 0; i < normalized.length; i++) {
      if (aliases.some((a) => normalized[i] === a || normalized[i].includes(a))) {
        mapping[field] = headers[i];
        break;
      }
    }
  }

  return mapping;
}

function parseDate(value) {
  if (!value) return "";

  // Already YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(String(value))) {
    return String(value);
  }

  // Excel datetime string: "2018-05-20 00:00:00"
  const dtMatch = String(value).match(/^(\d{4}-\d{2}-\d{2})/);
  if (dtMatch) return dtMatch[1];

  // MM/DD/YYYY or M/D/YYYY
  const mdyMatch = String(value).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (mdyMatch) {
    const [, m, d, y] = mdyMatch;
    return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }

  // Excel serial number (days since 1900-01-01)
  const num = Number(value);
  if (!isNaN(num) && num > 30000 && num < 60000) {
    const date = new Date((num - 25569) * 86400000);
    return date.toISOString().split("T")[0];
  }

  // Try native Date parsing as fallback
  const d = new Date(value);
  if (!isNaN(d.getTime())) {
    return d.toISOString().split("T")[0];
  }

  return "";
}

export function parseCSV(csvString) {
  const result = Papa.parse(csvString, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: true,
  });

  if (result.errors.length > 0 && result.data.length === 0) {
    return {
      positions: [],
      columnMapping: {},
      errors: result.errors.map((e) => e.message),
      warnings: [],
      rawRowCount: 0,
    };
  }

  const headers = result.meta.fields || [];
  const columnMapping = detectColumnMapping(headers);

  const errors = [];
  const warnings = [];
  const positions = [];

  if (!columnMapping.ticker) {
    errors.push("Could not detect a Ticker/Symbol column");
    return { positions, columnMapping, errors, warnings, rawRowCount: result.data.length };
  }

  for (let i = 0; i < result.data.length; i++) {
    const row = result.data[i];
    const rowNum = i + 2; // +2 for 1-indexed + header row

    const ticker = String(row[columnMapping.ticker] || "").trim().toUpperCase();
    if (!ticker) {
      warnings.push(`Row ${rowNum}: skipped (empty ticker)`);
      continue;
    }

    const shares = parseFloat(row[columnMapping.shares]) || 0;
    if (shares <= 0) {
      warnings.push(`Row ${rowNum}: skipped "${ticker}" (no shares)`);
      continue;
    }

    // Determine avg cost: direct field, or totalCost / shares
    let avgCost = 0;
    if (columnMapping.avgCost) {
      avgCost = parseFloat(row[columnMapping.avgCost]) || 0;
    }
    if (avgCost === 0 && columnMapping.totalCost) {
      const totalCost = parseFloat(row[columnMapping.totalCost]) || 0;
      if (totalCost > 0) avgCost = totalCost / shares;
    }

    // Determine current price: direct field, or marketValue / shares
    let currentPrice = 0;
    if (columnMapping.currentPrice) {
      currentPrice = parseFloat(row[columnMapping.currentPrice]) || 0;
    }
    if (currentPrice === 0 && columnMapping.marketValue) {
      const mv = parseFloat(row[columnMapping.marketValue]) || 0;
      if (mv > 0) currentPrice = mv / shares;
    }

    const date = parseDate(row[columnMapping.date]);
    const type = isKnownETF(ticker) ? "etf" : "stock";

    const position = {
      ticker,
      shares: String(shares),
      avgCost: avgCost ? String(Math.round(avgCost * 100) / 100) : "",
      currentPrice: currentPrice ? String(Math.round(currentPrice * 100) / 100) : "",
      type,
      date,
    };

    // Optional metadata
    if (columnMapping.accountId && row[columnMapping.accountId]) {
      position.accountId = String(row[columnMapping.accountId]).trim();
    }
    if (columnMapping.accountName && row[columnMapping.accountName]) {
      position.accountName = String(row[columnMapping.accountName]).trim();
    }
    if (columnMapping.cusip && row[columnMapping.cusip]) {
      position.cusip = String(row[columnMapping.cusip]).trim();
    }
    if (columnMapping.description && row[columnMapping.description]) {
      position.description = String(row[columnMapping.description]).trim();
    }

    positions.push(position);
  }

  return {
    positions,
    columnMapping,
    errors,
    warnings,
    rawRowCount: result.data.length,
  };
}
