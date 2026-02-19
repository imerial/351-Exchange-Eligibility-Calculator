const TABS = [
  { id: "deferral", label: "Tax Deferral" },
  { id: "summary", label: "Account Summary" },
];

export default function TabBar({ activeTab, onTabChange }) {
  return (
    <div className="mb-4 flex border-b border-[var(--color-dark-border)]">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`px-4 py-2 text-xs font-medium transition-colors relative ${
            activeTab === tab.id
              ? "text-indigo-400"
              : "text-gray-500 hover:text-gray-300"
          }`}
        >
          {tab.label}
          {activeTab === tab.id && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 rounded-full" />
          )}
        </button>
      ))}
    </div>
  );
}
