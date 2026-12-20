import type { ReactNode } from "react";

/** A label, its input and the error under it. */
export function Field({ label, error, hint, children, className = "" }: { label: string; error?: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block font-medium">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-sm opacity-75">{hint}</span>}
      {error && (
        <span role="alert" className="form-error block">
          {error}
        </span>
      )}
    </label>
  );
}
