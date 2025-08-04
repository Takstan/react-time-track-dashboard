export type TimeframeKey = "daily" | "weekly" | "monthly";

export type Timeframe = {
  daily: {
    current: number;
    previous: number;
  };

  weekly: {
    current: number;
    previous: number;
  };

  monthly: {
    current: number;
    previous: number;
  };
};

export type ActivityTitle =
  | "Work"
  | "Play"
  | "Study"
  | "Exercise"
  | "Social"
  | "Self Care";

export type Activity = {
  title: ActivityTitle;
  timeframes: Timeframe;
};
