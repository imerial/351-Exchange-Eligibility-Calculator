import { formatCurrency, formatPercent } from "../../lib/formatters";

export default function TaxDeferralSummary({
  totalValue,
  totalCostBasis,
  unrealizedGain,
  estimatedDeferral,
  positionBreakdown,
}) {
  const hasGains = unrealizedGain > 0;

  return (
    <div className="space-y-3">
      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-3">
        <MetricCard label="Total Market Value" value={formatCurrency(totalValue)} />
        <MetricCard label="Total Cost Basis" value={formatCurrency(totalCostBasis)} />
        <MetricCard
          label="Unrealized Gain"
          value={formatCurrency(unrealizedGain)}
          highlight={hasGains ? "emerald" : null}
        />
        <MetricCard
          label="Est. Tax Deferral"
          value={formatCurrency(estimatedDeferral)}
          highlight={hasGains ? "indigo" : null}
        />
      </div>

      {/* Per-position breakdown */}
      {positionBreakdown && positionBreakdown.length > 0 && hasGains && (
        <div className="rounded-xl border border-[var(--color-dark-border)] bg-[var(--color-dark-700)]">
          <div className="border-b border-[var(--color-dark-border)] px-4 py-2.5">
            <h4 className="text-xs font-semibold text-gray-300">
              Per-Position Tax Breakdown
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[var(--color-dark-600)] text-[10px] text-gray-500 uppercase">
                <tr>
                  <th className="px-3 py-1.5 font-medium">Ticker</th>
                  <th className="px-3 py-1.5 text-right font-medium">Cost Basis</th>
                  <th className="px-3 py-1.5 text-right font-medium">Mkt Value</th>
                  <th className="px-3 py-1.5 text-right font-medium">Gain</th>
                  <th className="px-3 py-1.5 font-medium">Term</th>
                  <th className="px-3 py-1.5 text-right font-medium">Rate</th>
                  <th className="px-3 py-1.5 text-right font-medium">Tax Saved</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-dark-border)]">
                {positionBreakdown.filter((p) => p.unrealizedGain > 0).map((p) => (
                  <tr key={p.ticker + p.costBasis} className="hover:bg-[var(--color-dark-600)]">
                    <td className="px-3 py-1.5 font-medium text-white uppercase">{p.ticker}</td>
                    <td className="px-3 py-1.5 text-right text-gray-400">{formatCurrency(p.costBasis)}</td>
                    <td className="px-3 py-1.5 text-right text-gray-300">{formatCurrency(p.marketValue)}</td>
                    <td className="px-3 py-1.5 text-right text-emerald-400">{formatCurrency(p.unrealizedGain)}</td>
                    <td className="px-3 py-1.5">
                      <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                        p.longTerm
                          ? "bg-blue-500/15 text-blue-400"
                          : "bg-amber-500/15 text-amber-400"
                      }`}>
                        {p.longTerm ? "Long" : "Short"}
                      </span>
                    </td>
                    <td className="px-3 py-1.5 text-right text-gray-400">{formatPercent(p.taxRate, 1)}</td>
                    <td className="px-3 py-1.5 text-right font-medium text-indigo-400">{formatCurrency(p.taxDeferred)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-[var(--color-dark-border)] px-3 py-2">
            <p className="text-[10px] text-gray-600">
              Long-term (&gt;1yr): 23.8% (20% LTCG + 3.8% NIIT) | Short-term (&lt;1yr): 40.8% (37% + 3.8% NIIT)
            </p>
          </div>
        </div>
      )}

      {!hasGains && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-3 text-center">
          <p className="text-xs font-medium text-red-400">No profitable assets to calculate deferral</p>
          <p className="mt-0.5 text-[10px] text-red-400/60">
            Ensure Current Price is higher than Avg Cost for at least one holding
          </p>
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
    <div className={`rounded-xl border p-3 ${highlight ? colors[highlight] : "border-[var(--color-dark-border)] bg-[var(--color-dark-700)]"}`}>
      <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider mb-1">{label}</p>
      <p className={`text-lg font-bold ${highlight ? valueColors[highlight] : "text-white"}`}>{value}</p>
    </div>
  );
}
