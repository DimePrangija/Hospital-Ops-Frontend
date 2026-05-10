"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { patientsAPI, claimsAPI } from "@/lib/api";
import { Patient, Claim } from "@/types";
import StatCard from "@/components/ui/StatCard";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import { formatCurrency, formatRelative } from "@/lib/utils";

export default function DashboardPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([patientsAPI.list(), claimsAPI.list()])
      .then(([p, c]) => {
        setPatients(p);
        setClaims(c);
      })
      .finally(() => setLoading(false));
  }, []);

  const open = claims.filter((c) => c.status === "open").length;
  const approved = claims.filter((c) => c.status === "approved");
  const approvedValue = approved.reduce((sum, c) => sum + Number(c.amount), 0);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Patients"
          value={patients.length}
          trend={`${patients.length} registered`}
          trendUp
          icon="👥"
          iconBg="#F3F0FF"
          iconColor="#7C3AED"
        />
        <StatCard
          label="Open Claims"
          value={open}
          trend={open > 0 ? `${open} pending review` : "All clear"}
          icon="📋"
          iconBg="#EFF6FF"
          iconColor="#2563EB"
        />
        <StatCard
          label="Approved Value"
          value={formatCurrency(approvedValue)}
          trend="Lifetime approved"
          trendUp
          icon="✅"
          iconBg="#F0FDF9"
          iconColor="#0D9488"
        />
        <StatCard
          label="Total Claims"
          value={claims.length}
          trend={`${claims.length} submitted`}
          icon="📄"
          iconBg="#FFF1F2"
          iconColor="#EF4444"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_340px]">
        <div className="bg-white rounded-xl border border-[var(--border)] overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border-soft)]">
            <span className="text-sm font-semibold text-[var(--text-primary)]">Recent Patients</span>
            <Link href="/patients" className="text-xs text-[var(--purple)] font-medium hover:underline">
              View all →
            </Link>
          </div>
          <div>
            {loading ? (
              <p className="text-sm text-[var(--text-muted)] p-8 text-center">Loading patients…</p>
            ) : patients.length > 0 ? (
              patients.slice(0, 6).map((patient) => (
                <Link
                  key={patient.id}
                  href={`/patients/${patient.id}`}
                  className="flex items-center gap-3 px-5 py-3 border-b border-[var(--border-soft)] hover:bg-gray-50 transition-colors"
                >
                  <Avatar name={patient.name} size={34} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">{patient.name}</p>
                    <p className="text-xs text-[var(--text-muted)] truncate">
                      {patient.medical_record_number} · {patient.insurance_provider || "No insurance"}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-[var(--text-muted)]">{formatRelative(patient.created_at)}</p>
                  </div>
                </Link>
              ))
            ) : (
              <p className="text-sm text-[var(--text-muted)] text-center py-8">No patients yet</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[var(--border)] overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-[var(--border-soft)]">
            <span className="text-sm font-semibold text-[var(--text-primary)]">Claims Queue</span>
            <Link href="/claims" className="text-xs text-[var(--purple)] font-medium hover:underline">
              All claims →
            </Link>
          </div>
          <div>
            {loading ? (
              <p className="text-sm text-[var(--text-muted)] p-8 text-center">Loading claims…</p>
            ) : claims.length > 0 ? (
              claims.slice(0, 5).map((claim) => (
                <div key={claim.id} className="px-4 py-3 border-b border-[var(--border-soft)] last:border-b-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-[var(--text-primary)]">{claim.patient_name}</span>
                    <span className="text-xs font-bold text-[var(--text-primary)]">{formatCurrency(claim.amount)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--text-muted)]">{claim.diagnosis_code}</span>
                    <Badge status={claim.status} />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-[var(--text-muted)] text-center py-8">No claims yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
