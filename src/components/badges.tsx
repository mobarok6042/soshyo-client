const STYLES: Record<string, string> = {
  open: "bg-success/15 text-success",
  confirmed: "bg-success/15 text-success",
  delivered: "bg-primary text-primary-content",
  paid: "bg-success/15 text-success",
  valid: "bg-success/15 text-success",
  active: "bg-success/15 text-success",
  verified: "bg-success/15 text-success",
  dispatched: "bg-info/15 text-info",
  pending: "bg-secondary/25 text-secondary-content dark:text-secondary",
  waiting: "bg-secondary/25 text-secondary-content dark:text-secondary",
  refund_pending: "bg-secondary/25 text-secondary-content dark:text-secondary",
  unpaid: "bg-base-300 text-base-content",
  inactive: "bg-base-300 text-base-content",
  cancelled: "bg-error/15 text-error",
  failed: "bg-error/15 text-error",
};

/** One color per status, the same on every page. */
export function StatusBadge({ status }: { status: string }) {
  const key = status.toLowerCase();
  const label = key.replace("_", " ");
  return (
    <span className={`inline-block whitespace-nowrap rounded-selector px-2.5 py-0.5 text-sm font-semibold ${STYLES[key] ?? "bg-base-300"}`}>
      {label.charAt(0).toUpperCase() + label.slice(1)}
    </span>
  );
}
