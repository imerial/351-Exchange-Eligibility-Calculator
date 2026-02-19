import { useState, useCallback } from "react";

let nextId = 1;

function createPosition() {
  return {
    id: String(nextId++),
    ticker: "",
    shares: "",
    avgCost: "",
    currentPrice: "",
    type: "stock",
    date: new Date().toISOString().split("T")[0],
  };
}

export function usePortfolio() {
  const [positions, setPositions] = useState(() => [createPosition()]);
  const [portfolioName, setPortfolioName] = useState("Tax Preview");

  const addPosition = useCallback(() => {
    setPositions((prev) => [...prev, createPosition()]);
  }, []);

  const updatePosition = useCallback((id, field, value) => {
    setPositions((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  }, []);

  const removePosition = useCallback((id) => {
    setPositions((prev) => {
      const filtered = prev.filter((p) => p.id !== id);
      return filtered.length === 0 ? [createPosition()] : filtered;
    });
  }, []);

  const resetPortfolio = useCallback(() => {
    setPositions([createPosition()]);
    setPortfolioName("Tax Preview");
  }, []);

  const importPositions = useCallback((newPositions, mode = "replace") => {
    const stamped = newPositions.map((p) => ({ ...p, id: String(nextId++) }));
    if (mode === "replace") {
      setPositions(stamped.length > 0 ? stamped : [createPosition()]);
    } else {
      setPositions((prev) => [...prev, ...stamped]);
    }
  }, []);

  return {
    positions,
    portfolioName,
    setPortfolioName,
    addPosition,
    updatePosition,
    removePosition,
    resetPortfolio,
    importPositions,
  };
}
