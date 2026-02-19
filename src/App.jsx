import { useState, useCallback } from "react";
import Layout from "./components/Layout";
import PortfolioForm from "./components/PortfolioForm/PortfolioForm";
import ResultsPanel from "./components/Results/ResultsPanel";
import { usePortfolio } from "./hooks/usePortfolio";
import { useEligibility } from "./hooks/useEligibility";

function App() {
  const {
    positions,
    portfolioName,
    setPortfolioName,
    addPosition,
    updatePosition,
    removePosition,
    resetPortfolio,
    importPositions,
  } = usePortfolio();

  const result = useEligibility(positions);
  const hasAccounts = positions.some((p) => p.accountId);
  const [isCalculated, setIsCalculated] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const apiKey = "d6bmns9r01qp4li02s10d6bmns9r01qp4li02s1g";

  const handleCalculate = useCallback(() => {
    setIsCalculated(true);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  }, []);

  const handleReset = useCallback(() => {
    resetPortfolio();
    setIsCalculated(false);
    setShowToast(false);
  }, [resetPortfolio]);

  return (
    <Layout>
      <PortfolioForm
        positions={positions}
        portfolioName={portfolioName}
        onPortfolioNameChange={setPortfolioName}
        onUpdate={updatePosition}
        onRemove={removePosition}
        onAdd={addPosition}
        onReset={handleReset}
        onCalculate={handleCalculate}
        onImport={importPositions}
        apiKey={apiKey}
      />
      <ResultsPanel
        result={result}
        isCalculated={isCalculated}
        toast={showToast ? { onClose: () => setShowToast(false) } : null}
        hasAccounts={hasAccounts}
      />
    </Layout>
  );
}

export default App;
