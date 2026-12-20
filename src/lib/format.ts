const number = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });
const date = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Dhaka",
});

export const formatMoney = (amount: number) => `৳${number.format(amount)}`;
export const formatKg = (kg: number) => `${number.format(kg)} kg`;
export const formatDate = (value: string) => date.format(new Date(value));

export const isPast = (value: string) => new Date(value) <= new Date();

/** Why a batch cannot be ordered right now, or null when it can. */
export function closedReason(batch: { status: string; availableKg: number; harvestDate: string }) {
  if (batch.status !== "open") return `This batch is ${batch.status}`;
  if (batch.availableKg === 0) return "Sold out";
  if (isPast(batch.harvestDate)) return "Harvest date has passed";
  return null;
}
