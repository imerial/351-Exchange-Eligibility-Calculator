import PositionRow from "./PositionRow";
import AddPositionButton from "./AddPositionButton";
import CsvImportButton from "./CsvImportButton";

export default function PortfolioForm({
  positions,
  portfolioName,
  onPortfolioNameChange,
  onUpdate,
  onRemove,
  onAdd,
  onReset,
  onCalculate,
  onImport,
  apiKey,
}) {
  return (
    <div className="lg:col-span-7">
      <div className="rounded-2xl border border-[var(--color-dark-border)] bg-[var(--color-dark-800)] p-6 shadow-xl">
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20">
              <svg className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
              </svg>
            </div>
            <h2 className="text-lg font-bold text-white">Enter Your Holdings</h2>
          </div>
          <button
            onClick={onCalculate}
            className="flex items-center gap-2 rounded-lg border border-[var(--color-dark-border)] bg-[var(--color-dark-700)] px-4 py-2 text-xs font-medium text-gray-300 transition-colors hover:bg-[var(--color-dark-600)] hover:text-white"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182" />
            </svg>
            Refresh
          </button>
        </div>

        {/* Portfolio Name */}
        <div className="mb-5">
          <label className="mb-1.5 block text-sm font-medium text-gray-400">
            Portfolio Name
          </label>
          <input
            type="text"
            value={portfolioName}
            onChange={(e) => onPortfolioNameChange(e.target.value)}
            className="w-full rounded-lg border border-[var(--color-dark-border)] bg-[var(--color-dark-900)] px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 focus:outline-none transition-colors"
          />
        </div>

        {/* Position rows */}
        <div className="space-y-3">
          {positions.map((position) => (
            <PositionRow
              key={position.id}
              position={position}
              onUpdate={onUpdate}
              onRemove={onRemove}
              apiKey={apiKey}
            />
          ))}
        </div>

        {/* Action buttons */}
        <div className="mt-5 flex items-center gap-3 flex-wrap">
          <AddPositionButton onClick={onAdd} />
          <CsvImportButton onImport={onImport} />

          <button
            onClick={onReset}
            className="rounded-lg border border-[var(--color-dark-border)] bg-[var(--color-dark-700)] px-5 py-2.5 text-sm font-medium text-gray-300 transition-colors hover:bg-[var(--color-dark-600)] hover:text-white"
          >
            Clear
          </button>

          <button
            onClick={onCalculate}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/40 active:scale-[0.98]"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V13.5Zm0 2.25h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V18Zm2.498-6.75h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V13.5Zm0 2.25h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V18Zm2.504-6.75h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V13.5Zm0 2.25h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V18Zm2.498-6.75h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V13.5ZM8.25 6h7.5v2.25h-7.5V6ZM12 2.25c-1.892 0-3.758.11-5.593.322C5.307 2.7 4.5 3.65 4.5 4.757V19.5a2.25 2.25 0 0 0 2.25 2.25h10.5a2.25 2.25 0 0 0 2.25-2.25V4.757c0-1.108-.806-2.057-1.907-2.185A48.507 48.507 0 0 0 12 2.25Z" />
            </svg>
            Calculate Tax Deferral
          </button>
        </div>
      </div>
    </div>
  );
}
