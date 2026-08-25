import type { Period } from "@/content";

/** "2024-05" → "2024.05" */
function ym(value: string): string {
  return value.replace("-", ".");
}

/** 기간 표기. end 가 없으면 진행 중으로 본다. */
export function formatPeriod(period: Period): string {
  return `${ym(period.start)} – ${period.end ? ym(period.end) : "현재"}`;
}
