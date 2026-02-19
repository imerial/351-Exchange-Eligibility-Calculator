import { useMemo } from "react";
import { calculateEligibility } from "../lib/calculator";

export function useEligibility(positions) {
  return useMemo(() => calculateEligibility(positions), [positions]);
}
