import { useState } from "react";
import EligibilityBadge from "./EligibilityBadge";
import RuleCard from "./RuleCard";
import IssuerBreakdownTable from "./IssuerBreakdownTable";
import TaxDeferralSummary from "./TaxDeferralSummary";
import TabBar from "./TabBar";
import AccountSummaryTab from "./AccountSummaryTab";
import CsvExportButton from "./CsvExportButton";
import { formatPercent } from "../../lib/formatters";

export default function ResultsPanel({ result, isCalculated, toast, hasAccounts }) {
  const [activeTab, setActiveTab] = useState("deferral");

  const showResults = isCalculated && result && result.totalValue > 0;

  return (
    <div className="lg:col-span-5">
      <div className="rounded-2xl border border-[var(--color-dark-border)] bg-[var(--color-dark-800)] p-6 shadow-xl relative">
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20">
              <svg className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
            </div>
            <h2 className="text-lg font-bold text-white">Estimated Tax Deferral</h2>
          </div>
          {showResults && <CsvExportButton result={result} />}
        </div>

        {/* Toast notification */}
        {toast && (
          <div className="absolute top-4 right-4 flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-medium text-white shadow-lg animate-fade-in">
            Tax preview calculated successfully!
            <button onClick={toast.onClose} className="ml-1 text-white/70 hover:text-white">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {!showResults ? (
          <div className="flex min-h-48 items-center justify-center rounded-xl border border-dashed border-[var(--color-dark-400)] p-8">
            <div className="text-center">
              <svg className="mx-auto mb-3 h-10 w-10 text-gray-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
              </svg>
              <p className="text-sm font-medium text-gray-500">
                Enter your holdings and click Calculate
              </p>
              <p className="mt-1 text-xs text-gray-600">
                Results will appear here
              </p>
            </div>
          </div>
        ) : (
          <>
            <TabBar activeTab={activeTab} onTabChange={setActiveTab} />

            {activeTab === "deferral" ? (
              <div className="space-y-4">
                <TaxDeferralSummary
                  totalValue={result.totalValue}
                  totalCostBasis={result.totalCostBasis}
                  unrealizedGain={result.totalUnrealizedGain}
                  estimatedDeferral={result.estimatedTaxDeferral}
                  positionBreakdown={result.positionBreakdown}
                />

                <EligibilityBadge passed={result.overallPass} />

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <RuleCard
                    title="25% Rule"
                    passed={result.rule25.passed}
                    description="No single issuer can exceed 25% of portfolio value"
                    currentValue={result.rule25.largestIssuer?.effectiveWeight || 0}
                    limit={0.25}
                    violations={result.rule25.violations}
                    details={
                      result.rule25.largestIssuer
                        ? `Largest: ${result.rule25.largestIssuer.issuer} at ${formatPercent(result.rule25.largestIssuer.effectiveWeight)}`
                        : null
                    }
                  />
                  <RuleCard
                    title="50% Rule"
                    passed={result.rule50.passed}
                    description="Top 5 issuers combined cannot exceed 50%"
                    currentValue={result.rule50.topFiveWeight}
                    limit={0.5}
                    violations={
                      !result.rule50.passed
                        ? [{ issuer: "Top 5 combined", weight: result.rule50.topFiveWeight, excessWeight: result.rule50.excessWeight }]
                        : []
                    }
                    details={`Top 5 combined: ${formatPercent(result.rule50.topFiveWeight)}`}
                  />
                </div>

                <IssuerBreakdownTable issuers={result.issuers} />
              </div>
            ) : (
              <AccountSummaryTab result={result} hasAccounts={hasAccounts} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
