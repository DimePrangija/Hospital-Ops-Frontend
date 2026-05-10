import { Claim } from "@/types";
import Badge from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils";

interface ClaimCardProps {
  claim: Claim;
  onAction: (id: string, action: "approve" | "deny" | "appeal") => Promise<void>;
}

export default function ClaimCard({ claim, onAction }: ClaimCardProps) {
  return (
    <div className="rounded-2xl border border-[var(--border-soft)] bg-white p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[var(--text-primary)]">{claim.patient_name || "Unknown patient"}</p>
          <p className="text-xs text-[var(--text-muted)]">{claim.diagnosis_code}</p>
        </div>
        <Badge status={claim.status} />
      </div>
      <div className="mt-3 flex items-center justify-between gap-4 text-sm text-[var(--text-muted)]">
        <span>{formatCurrency(claim.amount)}</span>
        <span>{new Date(claim.created_at).toLocaleDateString()}</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => onAction(claim.id, "approve")}
          className="rounded-lg bg-[#ECFDF5] px-3 py-2 text-[12px] font-semibold text-[#0D9488] hover:bg-[#D1FAE5]"
        >
          Approve
        </button>
        <button
          onClick={() => onAction(claim.id, "deny")}
          className="rounded-lg bg-[#FEF2F2] px-3 py-2 text-[12px] font-semibold text-[#DC2626] hover:bg-[#FEE2E2]"
        >
          Deny
        </button>
        <button
          onClick={() => onAction(claim.id, "appeal")}
          className="rounded-lg bg-[#FFFBEB] px-3 py-2 text-[12px] font-semibold text-[#B45309] hover:bg-[#FEF3C7]"
        >
          Appeal
        </button>
      </div>
    </div>
  );
}
