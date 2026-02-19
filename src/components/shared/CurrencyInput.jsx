import { useState, useCallback } from "react";

export default function CurrencyInput({ value, onChange, label, id }) {
  const [displayValue, setDisplayValue] = useState(() => formatDisplay(value));
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
    setDisplayValue(value > 0 ? String(value) : "");
  }, [value]);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    setDisplayValue(formatDisplay(value));
  }, [value]);

  const handleChange = useCallback(
    (e) => {
      const raw = e.target.value.replace(/[^0-9.]/g, "");
      setDisplayValue(raw);
      const parsed = parseFloat(raw);
      onChange(isNaN(parsed) ? 0 : parsed);
    },
    [onChange]
  );

  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          className="mb-1 block text-xs font-medium text-gray-500"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
          $
        </span>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          value={isFocused ? displayValue : formatDisplay(value)}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder="0"
          className="w-full rounded-lg border border-gray-300 py-2 pl-7 pr-3 text-sm text-gray-900 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
        />
      </div>
    </div>
  );
}

function formatDisplay(value) {
  if (!value || value === 0) return "";
  return new Intl.NumberFormat("en-US").format(value);
}
