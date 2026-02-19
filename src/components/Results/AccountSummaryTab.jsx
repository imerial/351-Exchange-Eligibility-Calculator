import { useState, useMemo } from "react";
import { formatCurrency, formatPercent } from "../../lib/formatters";

export default function AccountSummaryTab({ result, hasAccounts }) {
  const [navPerShare, setNavPerShare] = useState("25.00");

  const nav = parseFloat(navPerShare) || 0;
  const totalShares = nav > 0 ? result.totalValue / nav : 0;
  const wholeShares = Math.floor(totalShares);
  const breakageShares = totalShares - wholeShares;
  const breakageValue = breakageShares * nav;

  // Group by account if data exists
  const accountGroups = useMemo(() => {
    if (!hasAccounts) return [];
    const map = new Map();
    for (const p of result.positionBreakdown) {
      if (!p.accountId) continue;
      if (!map.has(p.accountId)) {
        map.set(p.accountId, {
          accountId: p.accountId,
          accountName: p.accountName || p.accountId,
          positions: [],
        });
      }
      map.get(p.accountId).positions.push(p);
    }
    return Array.from(map.values())
      .map((acct) => ({
        ...acct,
        positionCount: acct.positions.length,
        marketValue: acct.positions.reduce((s, p) => s + p.marketValue, 0),
        costBasis: acct.positions.reduce((s, p) => s + p.costBasis, 0),
        unrealizedGain: acct.positions.reduce((s, p) => s + p.unrealizedGain, 0),
        taxDeferred: acct.positions.reduce((s, p) => s + p.taxDeferred, 0),
      }))
      .map((acct) => ({
        ...acct,
        etfShares: nav > 0 ? Math.floor(acct.marketValue / nav) : 0,
        shareValue: nav > 0 ? Math.floor(acct.marketValue / nav) * nav : 0,
      }))
      .sort((a, b) => b.marketValue - a.marketValue);
  }, [result.positionBreakdown, hasAccounts, nav]);

  return (
    <div className="space-y-4">
      {/* Portfolio Overview */}
      <div className="grid grid-cols-2 gap-3">
        <MetricCard label="Total Market Value" value={formatCurrency(result.totalValue)} />
        <MetricCard label="Total Cost Basis" value={formatCurrency(result.totalCostBasis)} />
        <MetricCard
          label="Unrealized Gain"
          value={formatCurrency(result.totalUnrealizedGain)}
          highlight="emerald"
        />
        <MetricCard
          label="Est. Tax Deferral"
          value={formatCurrency(result.estimatedTaxDeferral)}
          highlight="indigo"
        />
      </div>

      {/* ST/LT Breakdown */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-3">
          <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider mb-1">
            Long-Term (23.8%)
          </p>
          <p className="text-sm font-bold text-blue-400">
            {formatCurrency(result.longTermGain)}
          </p>
          <p className="text-[10px] text-gray-500 mt-0.5">
            Tax deferred: {formatCurrency(result.longTermTaxDeferred)}
          </p>
        </div>
        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">
          <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider mb-1">
            Short-Term (40.8%)
          </p>
          <p className="text-sm font-bold text-amber-400">
            {formatCurrency(result.shortTermGain)}
          </p>
          <p className="text-[10px] text-gray-500 mt-0.5">
            Tax deferred: {formatCurrency(result.shortTermTaxDeferred)}
          </p>
        </div>
      </div>

      {/* Hypothetical ETF Shares */}
      <div className="rounded-xl border border-[var(--color-dark-border)] bg-[var(--color-dark-700)] p-4">
        <h4 className="text-xs font-semibold text-gray-300 mb-3">
          Hypothetical ETF Share Allocation
        </h4>
        <div className="flex items-center gap-3 mb-3">
          <label className="text-[10px] font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">
            NAV per Share
          </label>
          <div className="relative w-28">
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-500">$</span>
            <input
              type="text"
              inputMode="decimal"
              value={navPerShare}
              onChange={(e) => setNavPerShare(e.target.value)}
              className="w-full rounded-lg border border-[var(--color-dark-border)] bg-[var(--color-dark-800)] pl-6 pr-2.5 py-1.5 text-xs text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 focus:outline-none transition-colors"
            />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-wider">Total Shares</p>
            <p className="text-sm font-bold text-white">{wholeShares.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-wider">Share Breakage</p>
            <p className="text-sm font-bold text-gray-400">{breakageShares.toFixed(4)}</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-wider">Cash Due</p>
            <p className="text-sm font-bold text-gray-400">{formatCurrency(breakageValue)}</p>
          </div>
        </div>
      </div>

      {/* 25/50 Rule Status */}
      <div className="rounded-xl border border-[var(--color-dark-border)] bg-[var(--color-dark-700)] p-4">
        <h4 className="text-xs font-semibold text-gray-300 mb-2">Diversification Status</h4>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className={`inline-flex h-2 w-2 rounded-full ${result.rule25.passed ? "bg-emerald-400" : "bg-red-400"}`} />
            <span className="text-xs text-gray-400">
              25% Rule: {result.rule25.passed ? "Pass" : "Fail"}
              {result.rule25.largestIssuer && (
                <span className="text-gray-600">
                  {" "}— {result.rule25.largestIssuer.issuer} at {formatPercent(result.rule25.largestIssuer.effectiveWeight)}
                </span>
              )}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-1.5">
          <span className={`inline-flex h-2 w-2 rounded-full ${result.rule50.passed ? "bg-emerald-400" : "bg-red-400"}`} />
          <span className="text-xs text-gray-400">
            50% Rule: {result.rule50.passed ? "Pass" : "Fail"}
            <span className="text-gray-600"> — Top 5 at {formatPercent(result.rule50.topFiveWeight)}</span>
          </span>
        </div>
      </div>

      {/* Account Breakdown (conditional) */}
      {hasAccounts && accountGroups.length > 0 && (
        <div className="rounded-xl border border-[var(--color-dark-border)] bg-[var(--color-dark-700)]">
          <div className="border-b border-[var(--color-dark-border)] px-4 py-2.5">
            <h4 className="text-xs font-semibold text-gray-300">
              Account Breakdown ({accountGroups.length} accounts)
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[var(--color-dark-600)] text-[10px] text-gray-500 uppercase">
                <tr>
                  <th className="px-3 py-1.5 font-medium">Account</th>
                  <th className="px-3 py-1.5 text-right font-medium">Lots</th>
                  <th className="px-3 py-1.5 text-right font-medium">Mkt Value</th>
                  <th className="px-3 py-1.5 text-right font-medium">Gain</th>
                  <th className="px-3 py-1.5 text-right font-medium">Tax Saved</th>
                  <th className="px-3 py-1.5 text-right font-medium">ETF Shares</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-dark-border)]">
                {accountGroups.map((acct) => (
                  <tr key={acct.accountId} className="hover:bg-[var(--color-dark-600)]">
                    <td className="px-3 py-1.5">
                      <p className="font-medium text-white truncate max-w-[140px]">
                        {acct.accountId}
                      </p>
                      <p className="text-[10px] text-gray-600 truncate max-w-[140px]">
                        {acct.accountName}
                      </p>
                    </td>
                    <td className="px-3 py-1.5 text-right text-gray-400">{acct.positionCount}</td>
                    <td className="px-3 py-1.5 text-right text-gray-300">
                      {formatCurrency(acct.marketValue)}
                    </td>
                    <td className="px-3 py-1.5 text-right text-emerald-400">
                      {formatCurrency(acct.unrealizedGain)}
                    </td>
                    <td className="px-3 py-1.5 text-right text-indigo-400">
                      {formatCurrency(acct.taxDeferred)}
                    </td>
                    <td className="px-3 py-1.5 text-right font-medium text-white">
                      {acct.etfShares.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t border-[var(--color-dark-border)] bg-[var(--color-dark-600)]">
                <tr className="text-xs font-medium">
                  <td className="px-3 py-2 text-white">Total</td>
                  <td className="px-3 py-2 text-right text-gray-300">
                    {accountGroups.reduce((s, a) => s + a.positionCount, 0)}
                  </td>
                  <td className="px-3 py-2 text-right text-gray-300">
                    {formatCurrency(result.totalValue)}
                  </td>
                  <td className="px-3 py-2 text-right text-emerald-400">
                    {formatCurrency(result.totalUnrealizedGain)}
                  </td>
                  <td className="px-3 py-2 text-right text-indigo-400">
                    {formatCurrency(result.estimatedTaxDeferral)}
                  </td>
                  <td className="px-3 py-2 text-right text-white">
                    {wholeShares.toLocaleString()}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function MetricCard({ label, value, highlight }) {
  const colors = {
    emerald: "border-emerald-500/20 bg-emerald-500/5",
    indigo: "border-indigo-500/20 bg-indigo-500/5",
  };
  const valueColors = {
    emerald: "text-emerald-400",
    indigo: "text-indigo-400",
  };

  return (
    <div
      className={`rounded-xl border p-3 ${
        highlight ? colors[highlight] : "border-[var(--color-dark-border)] bg-[var(--color-dark-700)]"
      }`}
    >
      <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider mb-1">
        {label}
      </p>
      <p className={`text-lg font-bold ${highlight ? valueColors[highlight] : "text-white"}`}>
        {value}
      </p>
    </div>
  );
}
