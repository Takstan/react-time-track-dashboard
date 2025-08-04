import { useState } from "react";
import type { TimeframeKey } from "../types/activity";

export function useTimeDate() {
  const [timeframe, setTimeframe] = useState<TimeframeKey>("weekly");

  const timeframeLabel = {
    daily: "Yesterday",
    weekly: "Last Week",
    monthly: "Last Month",
  }[timeframe];

  return { timeframe, setTimeframe, timeframeLabel };
}
