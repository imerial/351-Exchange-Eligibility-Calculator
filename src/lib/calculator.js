import { getETFData, getIssuerName } from "../data/etfHoldings";

const LONG_TERM_RATE = 0.238; // 20% LTCG + 3.8% NIIT
const SHORT_TERM_RATE = 0.408; // 37% ordinary income + 3.8% NIIT
const ONE_YEAR_MS = 365.25 * 24 * 60 * 60 * 1000;

function isLongTerm(dateStr) {
  if (!dateStr) return true; // default to long-term if no date
  const acquired = new Date(dateStr);
  const now = new Date();
  return now - acquired >= ONE_YEAR_MS;
}

export function calculateEligibility(positions) {
  const normalizedPositions = positions
    .filter((p) => p.ticker.trim() !== "")
    .map((p) => {
      const shares = parseFloat(p.shares) || 0;
      const avgCost = parseFloat(p.avgCost) || 0;
      const currentPrice = parseFloat(p.currentPrice) || 0;
      const marketValue = shares * currentPrice;
      const costBasis = shares * avgCost;
      const unrealizedGain = Math.max(0, marketValue - costBasis);
      const longTerm = isLongTerm(p.date);
      const taxRate = longTerm ? LONG_TERM_RATE : SHORT_TERM_RATE;
      const taxDeferred = unrealizedGain * taxRate;
      return {
        ...p,
        shares,
        avgCost,
        currentPrice,
        marketValue,
        costBasis,
        unrealizedGain,
        longTerm,
        taxRate,
        taxDeferred,
      };
    })
    .filter((p) => p.marketValue > 0);

  const totalValue = normalizedPositions.reduce((sum, p) => sum + p.marketValue, 0);
  const totalCostBasis = normalizedPositions.reduce((sum, p) => sum + p.costBasis, 0);
  const totalUnrealizedGain = normalizedPositions.reduce((sum, p) => sum + p.unrealizedGain, 0);
  const totalTaxDeferred = normalizedPositions.reduce((sum, p) => sum + p.taxDeferred, 0);

  if (totalValue === 0) {
    return createEmptyResult();
  }

  // Build per-position breakdown for display
  const positionBreakdown = normalizedPositions.map((p) => ({
    ticker: p.ticker,
    type: p.type,
    shares: p.shares,
    costBasis: p.costBasis,
    marketValue: p.marketValue,
    unrealizedGain: p.unrealizedGain,
    longTerm: p.longTerm,
    taxRate: p.taxRate,
    taxDeferred: p.taxDeferred,
    date: p.date,
    accountId: p.accountId,
    accountName: p.accountName,
  }));

  // ST/LT breakdowns for Account Summary
  const longTermGain = normalizedPositions.filter((p) => p.longTerm).reduce((s, p) => s + p.unrealizedGain, 0);
  const shortTermGain = normalizedPositions.filter((p) => !p.longTerm).reduce((s, p) => s + p.unrealizedGain, 0);
  const longTermTaxDeferred = normalizedPositions.filter((p) => p.longTerm).reduce((s, p) => s + p.taxDeferred, 0);
  const shortTermTaxDeferred = normalizedPositions.filter((p) => !p.longTerm).reduce((s, p) => s + p.taxDeferred, 0);

  // Issuer look-through for diversification test
  const issuerMap = new Map();

  for (const position of normalizedPositions) {
    if (position.type === "etf") {
      const etfData = getETFData(position.ticker);

      if (etfData) {
        for (const holding of etfData.holdings) {
          addIssuerExposure(issuerMap, holding.issuer, {
            value: position.marketValue * holding.weight,
            source: etfData.ticker,
            ticker: holding.ticker,
          });
        }

        addIssuerExposure(issuerMap, `Other (${etfData.ticker})`, {
          value: position.marketValue * etfData.otherWeight,
          source: etfData.ticker,
          ticker: null,
          isOther: true,
        });
      } else {
        const issuerName = getIssuerName(position.ticker);
        addIssuerExposure(issuerMap, issuerName, {
          value: position.marketValue,
          source: "Direct (no look-through)",
          ticker: position.ticker,
          noLookThrough: true,
        });
      }
    } else {
      const issuerName = getIssuerName(position.ticker);
      addIssuerExposure(issuerMap, issuerName, {
        value: position.marketValue,
        source: "Direct",
        ticker: position.ticker,
      });
    }
  }

  const issuers = Array.from(issuerMap.entries())
    .map(([issuer, data]) => ({
      issuer,
      effectiveValue: data.value,
      effectiveWeight: data.value / totalValue,
      sources: data.sources,
      isOther: data.isOther || false,
    }))
    .sort((a, b) => b.effectiveWeight - a.effectiveWeight);

  const violations25 = issuers
    .filter((i) => !i.isOther && i.effectiveWeight > 0.25)
    .map((i) => ({
      issuer: i.issuer,
      weight: i.effectiveWeight,
      excessWeight: i.effectiveWeight - 0.25,
    }));

  const nonOtherIssuers = issuers.filter((i) => !i.isOther);
  const topFive = nonOtherIssuers.slice(0, 5);
  const topFiveWeight = topFive.reduce((sum, i) => sum + i.effectiveWeight, 0);

  return {
    totalValue,
    totalCostBasis,
    totalUnrealizedGain,
    estimatedTaxDeferral: totalTaxDeferred,
    longTermGain,
    shortTermGain,
    longTermTaxDeferred,
    shortTermTaxDeferred,
    positionBreakdown,
    issuers,
    rule25: {
      passed: violations25.length === 0,
      violations: violations25,
      largestIssuer: nonOtherIssuers[0] || null,
    },
    rule50: {
      passed: topFiveWeight <= 0.5,
      topFiveWeight,
      topFive: topFive.map((i) => ({
        issuer: i.issuer,
        weight: i.effectiveWeight,
      })),
      excessWeight: Math.max(0, topFiveWeight - 0.5),
    },
    overallPass: violations25.length === 0 && topFiveWeight <= 0.5,
  };
}

function addIssuerExposure(issuerMap, issuer, exposure) {
  if (!issuerMap.has(issuer)) {
    issuerMap.set(issuer, {
      value: 0,
      sources: [],
      isOther: exposure.isOther || false,
    });
  }

  const entry = issuerMap.get(issuer);
  entry.value += exposure.value;
  entry.sources.push({
    source: exposure.source,
    value: exposure.value,
    ticker: exposure.ticker,
  });
}

function createEmptyResult() {
  return {
    totalValue: 0,
    totalCostBasis: 0,
    totalUnrealizedGain: 0,
    estimatedTaxDeferral: 0,
    longTermGain: 0,
    shortTermGain: 0,
    longTermTaxDeferred: 0,
    shortTermTaxDeferred: 0,
    positionBreakdown: [],
    issuers: [],
    rule25: { passed: true, violations: [], largestIssuer: null },
    rule50: { passed: true, topFiveWeight: 0, topFive: [], excessWeight: 0 },
    overallPass: true,
  };
}
