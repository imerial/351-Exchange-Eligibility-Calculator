import { useEffect } from "react";
import { formatCurrency } from "../../lib/formatters";

export default function CsvImportModal({ parseResult, onImport, onCancel }) {
  const { positions, columnMapping, errors, warnings, rawRowCount } = parseResult;

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onCancel]);

  const preview = positions.slice(0, 5);
  const mappedFields = Object.entries(columnMapping)
    .map(([field, header]) => `${field} ← "${header}"`)
    .join(", ");

  const hasAccounts = positions.some((p) => p.accountId);
  const accountCount = hasAccounts
    ? new Set(positions.map((p) => p.accountId).filter(Boolean)).size
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <div className="mx-4 max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--color-dark-border)] bg-[var(--color-dark-800)] p-6 shadow-2xl">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white">Import CSV</h3>
            <p className="mt-0.5 text-xs text-gray-500">
              {rawRowCount} rows parsed → {positions.length} valid positions
              {hasAccounts && ` across ${accountCount} accounts`}
            </p>
          </div>
          <button
            onClick={onCancel}
            className="rounded-lg p-1.5 text-gray-500 hover:bg-[var(--color-dark-600)] hover:text-white transition-colors"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Column mapping */}
        <div className="mb-4 rounded-lg border border-[var(--color-dark-border)] bg-[var(--color-dark-700)] px-3 py-2">
          <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider mb-1">
            Detected Columns
          </p>
          <p className="text-xs text-gray-300 leading-relaxed">{mappedFields}</p>
        </div>

        {/* Errors */}
        {errors.length > 0 && (
          <div className="mb-4 rounded-lg border border-red-500/20 bg-red-500/5 p-3">
            <p className="text-xs font-medium text-red-400 mb-1">Errors</p>
            {errors.map((e, i) => (
              <p key={i} className="text-xs text-red-400/80">{e}</p>
            ))}
          </div>
        )}

        {/* Warnings */}
        {warnings.length > 0 && (
          <div className="mb-4 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
            <p className="text-xs font-medium text-amber-400 mb-1">
              {warnings.length} row{warnings.length !== 1 ? "s" : ""} skipped
            </p>
            {warnings.slice(0, 3).map((w, i) => (
              <p key={i} className="text-xs text-amber-400/80">{w}</p>
            ))}
            {warnings.length > 3 && (
              <p className="text-xs text-amber-400/60 mt-1">
                ...and {warnings.length - 3} more
              </p>
            )}
          </div>
        )}

        {/* Preview table */}
        {positions.length > 0 && (
          <div className="mb-4 overflow-x-auto rounded-lg border border-[var(--color-dark-border)]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[var(--color-dark-600)] text-[10px] text-gray-500 uppercase">
                <tr>
                  <th className="px-3 py-1.5 font-medium">Ticker</th>
                  <th className="px-3 py-1.5 text-right font-medium">Shares</th>
                  <th className="px-3 py-1.5 text-right font-medium">Avg Cost</th>
                  <th className="px-3 py-1.5 text-right font-medium">Price</th>
                  <th className="px-3 py-1.5 font-medium">Date</th>
                  {hasAccounts && <th className="px-3 py-1.5 font-medium">Account</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-dark-border)]">
                {preview.map((p, i) => (
                  <tr key={i} className="bg-[var(--color-dark-700)]">
                    <td className="px-3 py-1.5 font-medium text-white">{p.ticker}</td>
                    <td className="px-3 py-1.5 text-right text-gray-300">{p.shares}</td>
                    <td className="px-3 py-1.5 text-right text-gray-400">
                      {p.avgCost ? formatCurrency(parseFloat(p.avgCost)) : "—"}
                    </td>
                    <td className="px-3 py-1.5 text-right text-gray-300">
                      {p.currentPrice ? formatCurrency(parseFloat(p.currentPrice)) : "—"}
                    </td>
                    <td className="px-3 py-1.5 text-gray-400">{p.date || "—"}</td>
                    {hasAccounts && (
                      <td className="px-3 py-1.5 text-gray-400 truncate max-w-[120px]">
                        {p.accountId || "—"}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            {positions.length > 5 && (
              <div className="border-t border-[var(--color-dark-border)] bg-[var(--color-dark-700)] px-3 py-1.5">
                <p className="text-[10px] text-gray-600">
                  ...and {positions.length - 5} more rows
                </p>
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        {positions.length > 0 && (
          <div className="flex items-center justify-end gap-3">
            <button
              onClick={onCancel}
              className="rounded-lg border border-[var(--color-dark-border)] bg-[var(--color-dark-700)] px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-[var(--color-dark-600)] hover:text-white"
            >
              Cancel
            </button>
            <button
              onClick={() => onImport("append")}
              className="rounded-lg border border-[var(--color-dark-border)] bg-[var(--color-dark-700)] px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-[var(--color-dark-600)] hover:text-white"
            >
              Append to Existing
            </button>
            <button
              onClick={() => onImport("replace")}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 active:scale-[0.98]"
            >
              Replace All ({positions.length} rows)
            </button>
          </div>
        )}

        {positions.length === 0 && errors.length > 0 && (
          <div className="flex justify-end">
            <button
              onClick={onCancel}
              className="rounded-lg border border-[var(--color-dark-border)] bg-[var(--color-dark-700)] px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-[var(--color-dark-600)] hover:text-white"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
