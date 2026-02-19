export default function EligibilityBadge({ passed }) {
  return (
    <div
      className={`rounded-xl p-4 text-center transition-all duration-500 ${
        passed
          ? "bg-emerald-500/10 border border-emerald-500/20"
          : "bg-red-500/10 border border-red-500/20"
      }`}
    >
      <div className="mb-1.5 flex justify-center">
        {passed ? (
          <svg className="h-8 w-8 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        ) : (
          <svg className="h-8 w-8 text-red-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        )}
      </div>
      <h3 className={`text-base font-bold ${passed ? "text-emerald-400" : "text-red-400"}`}>
        {passed ? "ELIGIBLE" : "NOT ELIGIBLE"}
      </h3>
      <p className="mt-0.5 text-xs text-gray-400">
        {passed
          ? "Portfolio passes the 25/50 diversification test"
          : "Portfolio fails the 25/50 diversification test"}
      </p>
    </div>
  );
}
