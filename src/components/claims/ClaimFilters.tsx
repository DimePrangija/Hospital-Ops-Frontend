import { ClaimStatus } from "@/types";

const OPTIONS: Array<{ label: string; value: string }> = [
  { label: "All", value: "" },
  { label: "Open", value: "open" },
  { label: "Approved", value: "approved" },
  { label: "Denied", value: "denied" },
  { label: "Appealing", value: "appealing" },
];

export default function ClaimFilters({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
            value === option.value
              ? "border-[var(--purple)] bg-[var(--purple-light)] text-[var(--purple)]"
              : "border-[var(--border)] bg-white text-[var(--text-secondary)] hover:border-[var(--purple)] hover:text-[var(--text-primary)]"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
