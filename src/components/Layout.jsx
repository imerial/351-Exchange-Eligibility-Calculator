export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[var(--color-dark-900)] font-sans">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {children}
        </div>
      </main>

      <div className="mx-auto max-w-3xl px-4 pb-6">
        <div className="rounded-2xl bg-indigo-600/20 border border-indigo-500/30 px-6 py-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <svg className="h-4 w-4 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
            </svg>
            <span className="text-sm font-medium text-indigo-200">
              This is a preview with limited information.
            </span>
          </div>
          <p className="text-xs text-indigo-300/70">
            Register to see complete conversion details including shares to exchange and portfolio percentages.
          </p>
        </div>
      </div>

      <footer className="pb-6">
        <p className="text-center text-xs text-gray-600">
          This tool is for educational purposes only and does not constitute tax, legal, or investment advice.
        </p>
      </footer>
    </div>
  );
}
