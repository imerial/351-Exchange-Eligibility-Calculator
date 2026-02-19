export default function ProgressBar({
  value,
  max = 1,
  threshold,
  warningAt,
  className = "",
}) {
  const pct = Math.min((value / max) * 100, 100);
  const thresholdPct = threshold ? (threshold / max) * 100 : null;

  let barColor = "bg-emerald-500";
  if (threshold && value > threshold) {
    barColor = "bg-red-500";
  } else if (warningAt && value > warningAt) {
    barColor = "bg-amber-500";
  }

  return (
    <div className={`relative h-2 w-full rounded-full bg-[var(--color-dark-500)] ${className}`}>
      <div
        className={`h-full rounded-full transition-all duration-500 ease-out ${barColor}`}
        style={{ width: `${pct}%` }}
      />
      {thresholdPct != null && (
        <div
          className="absolute top-0 h-full w-0.5 bg-gray-500"
          style={{ left: `${thresholdPct}%` }}
        />
      )}
    </div>
  );
}
