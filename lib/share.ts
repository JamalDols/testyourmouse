export const shareableTests = {
  cps: { name: "CPS Test", href: "/cps-test", unit: "CPS", max: 100 },
  reaction: { name: "Reaction Time Test", href: "/reaction-time-test", unit: "ms", max: 5000 },
  aim: { name: "Aim Test", href: "/aim-test", unit: "%", max: 100 },
  "polling-rate": { name: "Polling Rate Test", href: "/polling-rate-test", unit: "Hz", max: 16000 },
} as const;

export type ShareableTest = keyof typeof shareableTests;

export function getRating(test: ShareableTest, score: number): string {
  switch (test) {
    case "cps":
      if (score >= 12) return "Competitive level clicking";
      if (score >= 8) return "Good clicking speed";
      return "Average clicking speed";
    case "reaction":
      if (score < 200) return "Excellent reflexes";
      if (score < 250) return "Good reflexes";
      if (score < 300) return "Average reflexes";
      return "Room to improve";
    case "aim":
      if (score >= 90) return "Excellent accuracy";
      if (score >= 75) return "Good accuracy";
      return "Keep practicing";
    case "polling-rate":
      if (score >= 3000) return "Ultra high polling rate";
      if (score >= 800) return "Gaming grade polling rate";
      return "Standard polling rate";
  }
}

export function parseShare(test: string, score: string) {
  if (!(test in shareableTests)) return null;
  const value = Number(score);
  const config = shareableTests[test as ShareableTest];
  if (!Number.isFinite(value) || value <= 0 || value > config.max) return null;
  return { test: test as ShareableTest, config, score: value };
}
