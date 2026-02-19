import { useState } from "react";
import { formatPercent, formatCurrency } from "../../lib/formatters";

const INITIAL_SHOW = 10;

export default function IssuerBreakdownTable({ issuers }) {
  const [showAll, setShowAll] = useState(false);

  const displayIssuers = showAll ? issuers : issuers.slice(0, INITIAL_SHOW);
  const hasMore = issuers.length > INITIAL_SHOW;

  return (
    <div className="rounded-xl border border-[var(--color-dark-border)] bg-[var(--color-dark-700)]">
      <div className="border-b border-[var(--color-dark-border)] px-4 py-2.5">
        <h4 className="text-xs font-semibold text-gray-300">
          Issuer Breakdown
          <span className="ml-2 text-[10px] font-normal text-gray-500">
            after look-through
          </span>
        </h4>
      </div>

      <div className="max-h-64 overflow-y-auto">
        <table className="w-full text-left text-xs">
          <thead className="sticky top-0 bg-[var(--color-dark-600)] text-[10px] text-gray-500 uppercase">
            <tr>
              <th className="px-3 py-1.5 font-medium">#</th>
              <th className="px-3 py-1.5 font-medium">Issuer</th>
              <th className="px-3 py-1.5 text-right font-medium">Weight</th>
              <th className="px-3 py-1.5 font-medium w-20"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-dark-border)]">
            {displayIssuers.map((issuer, i) => {
              const isViolation = !issuer.isOther && issuer.effectiveWeight > 0.25;
              return (
                <tr
                  key={issuer.issuer}
                  className={`transition-colors ${
                    isViolation
                      ? "bg-red-500/5"
                      : "hover:bg-[var(--color-dark-600)]"
                  }`}
                >
                  <td className="px-3 py-1.5 text-gray-600">{i + 1}</td>
                  <td className="px-3 py-1.5">
                    <span className={`font-medium ${issuer.isOther ? "text-gray-600 italic" : isViolation ? "text-red-400" : "text-gray-300"}`}>
                      {issuer.issuer}
                    </span>
                  </td>
                  <td className={`px-3 py-1.5 text-right font-medium ${isViolation ? "text-red-400" : "text-gray-400"}`}>
                    {formatPercent(issuer.effectiveWeight)}
                  </td>
                  <td className="px-3 py-1.5">
                    {!issuer.isOther && (
                      <div className="h-1.5 w-full rounded-full bg-[var(--color-dark-500)]">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${isViolation ? "bg-red-500" : "bg-indigo-500"}`}
                          style={{ width: `${Math.min(issuer.effectiveWeight * 100 / 0.3, 100)}%` }}
                        />
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {hasMore && (
        <div className="border-t border-[var(--color-dark-border)] px-4 py-2 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-[10px] font-medium text-indigo-400 hover:text-indigo-300"
          >
            {showAll ? "Show less" : `Show all ${issuers.length} issuers`}
          </button>
        </div>
      )}
    </div>
  );
}
