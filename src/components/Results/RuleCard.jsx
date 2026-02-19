import ProgressBar from "../shared/ProgressBar";
import { formatPercent } from "../../lib/formatters";

export default function RuleCard({
  title,
  passed,
  description,
  currentValue,
  limit,
  violations,
  details,
}) {
  return (
    <div
      className={`rounded-xl border p-3.5 transition-all ${
        passed
          ? "border-emerald-500/20 bg-emerald-500/5"
          : "border-red-500/20 bg-red-500/5"
      }`}
    >
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-xs font-semibold text-gray-200">{title}</h4>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
            passed
              ? "bg-emerald-500/20 text-emerald-400"
              : "bg-red-500/20 text-red-400"
          }`}
        >
          {passed ? "PASS" : "FAIL"}
        </span>
      </div>

      <p className="mb-2 text-[10px] text-gray-500">{description}</p>

      {details && (
        <p className="mb-2 text-xs font-medium text-gray-300">{details}</p>
      )}

      <ProgressBar
        value={currentValue}
        max={1}
        threshold={limit}
        warningAt={limit * 0.8}
        className="mb-1.5"
      />

      <div className="flex justify-between text-[10px] text-gray-500">
        <span>Current: {formatPercent(currentValue)}</span>
        <span>Limit: {formatPercent(limit)}</span>
      </div>

      {violations && violations.length > 0 && (
        <div className="mt-2 space-y-1">
          {violations.map((v) => (
            <div
              key={v.issuer}
              className="rounded-lg bg-red-500/10 px-2.5 py-1.5 text-[10px] text-red-400"
            >
              <span className="font-semibold">{v.issuer}</span> at{" "}
              {formatPercent(v.weight)} — over by {formatPercent(v.excessWeight)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
