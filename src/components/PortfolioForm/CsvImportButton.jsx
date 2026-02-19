import { useRef, useState, useCallback } from "react";
import { parseCSV } from "../../lib/csvParser";
import CsvImportModal from "./CsvImportModal";

export default function CsvImportButton({ onImport }) {
  const fileRef = useRef(null);
  const [parseResult, setParseResult] = useState(null);

  const handleFileChange = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const csvString = ev.target.result;
      const result = parseCSV(csvString);
      setParseResult(result);
    };
    reader.readAsText(file);

    // Reset so the same file can be selected again
    e.target.value = "";
  }, []);

  const handleImport = useCallback(
    (mode) => {
      if (parseResult) {
        onImport(parseResult.positions, mode);
      }
      setParseResult(null);
    },
    [parseResult, onImport]
  );

  return (
    <>
      <input
        ref={fileRef}
        type="file"
        accept=".csv,.tsv,.txt"
        onChange={handleFileChange}
        className="hidden"
      />
      <button
        onClick={() => fileRef.current?.click()}
        className="flex items-center gap-1.5 rounded-lg border border-dashed border-[var(--color-dark-400)] px-4 py-2.5 text-sm font-medium text-gray-400 transition-colors hover:border-indigo-500/50 hover:text-indigo-400"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
        </svg>
        Import CSV
      </button>

      {parseResult && (
        <CsvImportModal
          parseResult={parseResult}
          onImport={handleImport}
          onCancel={() => setParseResult(null)}
        />
      )}
    </>
  );
}
