function escapeCSV(value) {
  const str = String(value ?? "");
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function toCSV(headers, rows) {
  const lines = [headers.map(escapeCSV).join(",")];
  for (const row of rows) {
    lines.push(row.map(escapeCSV).join(","));
  }
  return lines.join("\n");
}

export function exportTaxLotDetail(positionBreakdown) {
  const hasAccounts = positionBreakdown.some((p) => p.accountId);

  const headers = [
    "Ticker",
    "Shares",
    "Avg Cost",
    "Current Price",
    "Market Value",
    "Cost Basis",
    "Unrealized Gain",
    "Term",
    "Tax Rate",
    "Tax Deferred",
    "Date",
  ];
  if (hasAccounts) {
    headers.push("Account #", "Account Name");
  }

  const rows = positionBreakdown.map((p) => {
    const row = [
      p.ticker,
      p.shares,
      (p.costBasis / p.shares).toFixed(2),
      (p.marketValue / p.shares).toFixed(2),
      p.marketValue.toFixed(2),
      p.costBasis.toFixed(2),
      p.unrealizedGain.toFixed(2),
      p.longTerm ? "Long-term" : "Short-term",
      (p.taxRate * 100).toFixed(1) + "%",
      p.taxDeferred.toFixed(2),
      p.date || "",
    ];
    if (hasAccounts) {
      row.push(p.accountId || "", p.accountName || "");
    }
    return row;
  });

  return toCSV(headers, rows);
}

export function exportIssuerBreakdown(issuers) {
  const headers = ["Rank", "Issuer", "Effective Value", "Effective Weight", "Sources", "Exceeds 25%"];

  const rows = issuers.map((issuer, i) => [
    i + 1,
    issuer.issuer,
    issuer.effectiveValue.toFixed(2),
    (issuer.effectiveWeight * 100).toFixed(2) + "%",
    issuer.sources.map((s) => `${s.ticker} (${s.source})`).join("; "),
    issuer.effectiveWeight > 0.25 ? "Yes" : "No",
  ]);

  return toCSV(headers, rows);
}

export function downloadCSV(csvString, filename) {
  const blob = new Blob(["\ufeff" + csvString], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
