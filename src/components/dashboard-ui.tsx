import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-4xl font-medium">{title}</h1>
      {children}
    </div>
  );
}

export function StatCards({ items }: { items: { label: string; value?: string; note?: string; Icon: LucideIcon }[] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map(({ label, value, note, Icon }) => (
        <div key={label} className="rounded-box border border-base-300 bg-base-100 p-5 transition-colors hover:border-primary/40">
          <dt className="flex items-center justify-between gap-2 font-medium">
            {label} <Icon className="size-5 text-primary" aria-hidden />
          </dt>
          <dd className="mt-2 font-display text-4xl font-medium">
            {value ?? <span className="skeleton inline-block h-8 w-24 align-middle" />}
            {note && <span className="mt-1 block font-sans text-sm font-normal">{note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Scrolls sideways inside itself on small screens, so the page never does. */
export function DataTable({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
      <table className="table">
        <thead className="text-base-content">
          <tr>
            {head.map((label) => (
              <th key={label} scope="col" className="whitespace-nowrap text-sm">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

type FilterProps = { label: string; value: string; options: string[]; onChange: (value: string) => void };

export function StatusFilter({ label, value, options, onChange }: FilterProps) {
  return (
    <select aria-label={label} className="select w-auto" value={value} onChange={(event) => onChange(event.target.value)}>
      <option value="">All</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option.charAt(0).toUpperCase() + option.slice(1).toLowerCase()}
        </option>
      ))}
    </select>
  );
}
