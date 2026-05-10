import Link from "next/link";
import { Patient } from "@/types";
import { formatRelative } from "@/lib/utils";

export default function PatientRow({ patient }: { patient: Patient }) {
  return (
    <Link
      href={`/patients/${patient.id}`}
      className="group flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-soft)] bg-white px-4 py-4 hover:border-[var(--purple)] hover:bg-[var(--purple-soft)] transition-colors"
    >
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[var(--text-primary)] truncate">{patient.name}</p>
        <p className="text-xs text-[var(--text-muted)] truncate">
          {patient.medical_record_number} · {patient.insurance_provider || "No insurance"}
        </p>
      </div>
      <div className="text-right text-[11px] text-[var(--text-muted)]">{formatRelative(patient.created_at)}</div>
    </Link>
  );
}
