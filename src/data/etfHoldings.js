export const ETF_DATA = {
  SPY: {
    ticker: "SPY",
    name: "SPDR S&P 500 ETF Trust",
    totalHoldings: 504,
    holdings: [
      { ticker: "NVDA", issuer: "NVIDIA Corporation", weight: 0.0776 },
      { ticker: "AAPL", issuer: "Apple Inc.", weight: 0.0663 },
      { ticker: "MSFT", issuer: "Microsoft Corporation", weight: 0.0503 },
      { ticker: "AMZN", issuer: "Amazon.com Inc.", weight: 0.0338 },
      { ticker: "GOOGL", issuer: "Alphabet Inc.", weight: 0.0540 },
      { ticker: "AVGO", issuer: "Broadcom Inc.", weight: 0.0267 },
      { ticker: "META", issuer: "Meta Platforms Inc.", weight: 0.0238 },
      { ticker: "TSLA", issuer: "Tesla Inc.", weight: 0.0196 },
      { ticker: "BRK.B", issuer: "Berkshire Hathaway Inc.", weight: 0.0155 },
      { ticker: "LLY", issuer: "Eli Lilly and Company", weight: 0.0130 },
    ],
    otherWeight: 0.6194,
  },

  QQQ: {
    ticker: "QQQ",
    name: "Invesco QQQ Trust",
    totalHoldings: 104,
    holdings: [
      { ticker: "NVDA", issuer: "NVIDIA Corporation", weight: 0.0886 },
      { ticker: "AAPL", issuer: "Apple Inc.", weight: 0.0769 },
      { ticker: "MSFT", issuer: "Microsoft Corporation", weight: 0.0582 },
      { ticker: "AMZN", issuer: "Amazon.com Inc.", weight: 0.0424 },
      { ticker: "TSLA", issuer: "Tesla Inc.", weight: 0.0404 },
      { ticker: "META", issuer: "Meta Platforms Inc.", weight: 0.0370 },
      { ticker: "GOOGL", issuer: "Alphabet Inc.", weight: 0.0669 },
      { ticker: "WMT", issuer: "Walmart Inc.", weight: 0.0343 },
      { ticker: "AVGO", issuer: "Broadcom Inc.", weight: 0.0310 },
      { ticker: "COST", issuer: "Costco Wholesale Corp.", weight: 0.0260 },
    ],
    otherWeight: 0.4983,
  },

  VOO: {
    ticker: "VOO",
    name: "Vanguard S&P 500 ETF",
    totalHoldings: 518,
    holdings: [
      { ticker: "NVDA", issuer: "NVIDIA Corporation", weight: 0.0783 },
      { ticker: "AAPL", issuer: "Apple Inc.", weight: 0.0646 },
      { ticker: "MSFT", issuer: "Microsoft Corporation", weight: 0.0539 },
      { ticker: "AMZN", issuer: "Amazon.com Inc.", weight: 0.0392 },
      { ticker: "GOOGL", issuer: "Alphabet Inc.", weight: 0.0596 },
      { ticker: "AVGO", issuer: "Broadcom Inc.", weight: 0.0264 },
      { ticker: "META", issuer: "Meta Platforms Inc.", weight: 0.0263 },
      { ticker: "TSLA", issuer: "Tesla Inc.", weight: 0.0204 },
      { ticker: "BRK.B", issuer: "Berkshire Hathaway Inc.", weight: 0.0149 },
      { ticker: "LLY", issuer: "Eli Lilly and Company", weight: 0.0130 },
    ],
    otherWeight: 0.6034,
  },

  VTI: {
    ticker: "VTI",
    name: "Vanguard Total Stock Market ETF",
    totalHoldings: 3525,
    holdings: [
      { ticker: "NVDA", issuer: "NVIDIA Corporation", weight: 0.0662 },
      { ticker: "AAPL", issuer: "Apple Inc.", weight: 0.0575 },
      { ticker: "MSFT", issuer: "Microsoft Corporation", weight: 0.0480 },
      { ticker: "AMZN", issuer: "Amazon.com Inc.", weight: 0.0345 },
      { ticker: "GOOGL", issuer: "Alphabet Inc.", weight: 0.0528 },
      { ticker: "AVGO", issuer: "Broadcom Inc.", weight: 0.0235 },
      { ticker: "META", issuer: "Meta Platforms Inc.", weight: 0.0234 },
      { ticker: "TSLA", issuer: "Tesla Inc.", weight: 0.0182 },
      { ticker: "LLY", issuer: "Eli Lilly and Company", weight: 0.0132 },
      { ticker: "JPM", issuer: "JPMorgan Chase & Co.", weight: 0.0120 },
    ],
    otherWeight: 0.6507,
  },

  IWM: {
    ticker: "IWM",
    name: "iShares Russell 2000 ETF",
    totalHoldings: 1945,
    holdings: [
      { ticker: "BE", issuer: "Bloom Energy Corporation", weight: 0.0103 },
      { ticker: "CRDO", issuer: "Credo Technology Group Holding Ltd", weight: 0.0062 },
      { ticker: "FN", issuer: "Fabrinet", weight: 0.0058 },
      { ticker: "NXT", issuer: "Nextracker Inc.", weight: 0.0058 },
      { ticker: "KTOS", issuer: "Kratos Defense & Security Solutions", weight: 0.0050 },
      { ticker: "SATS", issuer: "EchoStar Corporation", weight: 0.0050 },
      { ticker: "CDE", issuer: "Coeur Mining Inc.", weight: 0.0045 },
      { ticker: "HL", issuer: "Hecla Mining Company", weight: 0.0044 },
      { ticker: "GH", issuer: "Guardant Health Inc.", weight: 0.0042 },
      { ticker: "STRL", issuer: "Sterling Infrastructure Inc.", weight: 0.0041 },
    ],
    otherWeight: 0.9447,
  },

  DIA: {
    ticker: "DIA",
    name: "SPDR Dow Jones Industrial Average ETF",
    totalHoldings: 30,
    holdings: [
      { ticker: "GS", issuer: "Goldman Sachs Group Inc.", weight: 0.0896 },
      { ticker: "UNH", issuer: "UnitedHealth Group Inc.", weight: 0.0789 },
      { ticker: "MSFT", issuer: "Microsoft Corporation", weight: 0.0651 },
      { ticker: "HD", issuer: "The Home Depot Inc.", weight: 0.0623 },
      { ticker: "CAT", issuer: "Caterpillar Inc.", weight: 0.0556 },
      { ticker: "SHW", issuer: "Sherwin-Williams Company", weight: 0.0532 },
      { ticker: "AMGN", issuer: "Amgen Inc.", weight: 0.0481 },
      { ticker: "V", issuer: "Visa Inc.", weight: 0.0467 },
      { ticker: "CRM", issuer: "Salesforce Inc.", weight: 0.0427 },
      { ticker: "AXP", issuer: "American Express Company", weight: 0.0413 },
    ],
    otherWeight: 0.4165,
  },
};

export const TICKER_TO_ISSUER = {
  // Mega-cap tech
  AAPL: "Apple Inc.",
  MSFT: "Microsoft Corporation",
  NVDA: "NVIDIA Corporation",
  GOOGL: "Alphabet Inc.",
  GOOG: "Alphabet Inc.",
  AMZN: "Amazon.com Inc.",
  META: "Meta Platforms Inc.",
  TSLA: "Tesla Inc.",
  AVGO: "Broadcom Inc.",
  NFLX: "Netflix Inc.",
  CRM: "Salesforce Inc.",
  ORCL: "Oracle Corporation",
  AMD: "Advanced Micro Devices Inc.",
  INTC: "Intel Corporation",
  CSCO: "Cisco Systems Inc.",
  ADBE: "Adobe Inc.",
  QCOM: "Qualcomm Inc.",
  TXN: "Texas Instruments Inc.",
  AMAT: "Applied Materials Inc.",
  MU: "Micron Technology Inc.",

  // Finance
  "BRK.B": "Berkshire Hathaway Inc.",
  "BRK.A": "Berkshire Hathaway Inc.",
  JPM: "JPMorgan Chase & Co.",
  V: "Visa Inc.",
  MA: "Mastercard Inc.",
  BAC: "Bank of America Corp.",
  GS: "Goldman Sachs Group Inc.",
  MS: "Morgan Stanley",
  AXP: "American Express Company",
  WFC: "Wells Fargo & Co.",

  // Healthcare
  LLY: "Eli Lilly and Company",
  UNH: "UnitedHealth Group Inc.",
  JNJ: "Johnson & Johnson",
  PFE: "Pfizer Inc.",
  ABBV: "AbbVie Inc.",
  MRK: "Merck & Co. Inc.",
  TMO: "Thermo Fisher Scientific Inc.",
  ABT: "Abbott Laboratories",
  AMGN: "Amgen Inc.",

  // Consumer
  WMT: "Walmart Inc.",
  COST: "Costco Wholesale Corp.",
  PG: "Procter & Gamble Co.",
  KO: "The Coca-Cola Company",
  PEP: "PepsiCo Inc.",
  HD: "The Home Depot Inc.",
  MCD: "McDonald's Corporation",
  NKE: "Nike Inc.",
  SBUX: "Starbucks Corporation",

  // Industrial / Energy
  XOM: "Exxon Mobil Corporation",
  CVX: "Chevron Corporation",
  CAT: "Caterpillar Inc.",
  BA: "Boeing Company",
  GE: "GE Aerospace",
  RTX: "RTX Corporation",
  HON: "Honeywell International Inc.",
  UPS: "United Parcel Service Inc.",
  LMT: "Lockheed Martin Corp.",

  // Other large-cap
  DIS: "The Walt Disney Company",
  CMCSA: "Comcast Corporation",
  T: "AT&T Inc.",
  VZ: "Verizon Communications Inc.",
  SHW: "Sherwin-Williams Company",

  // IWM top holdings
  BE: "Bloom Energy Corporation",
  CRDO: "Credo Technology Group Holding Ltd",
  FN: "Fabrinet",
  NXT: "Nextracker Inc.",
  KTOS: "Kratos Defense & Security Solutions",
  SATS: "EchoStar Corporation",
  CDE: "Coeur Mining Inc.",
  HL: "Hecla Mining Company",
  GH: "Guardant Health Inc.",
  STRL: "Sterling Infrastructure Inc.",
};

export function getETFData(ticker) {
  return ETF_DATA[ticker.toUpperCase()] || null;
}

export function getIssuerName(ticker) {
  return TICKER_TO_ISSUER[ticker.toUpperCase()] || ticker.toUpperCase();
}

export function isKnownETF(ticker) {
  return ticker.toUpperCase() in ETF_DATA;
}

export function getKnownETFTickers() {
  return Object.keys(ETF_DATA);
}
