"use client";
import { useEffect, useState } from "react";
import { patientsAPI, claimsAPI } from "@/lib/api";
import { Patient, Claim } from "@/types";
import StatCard from "@/components/ui/StatCard";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import { formatCurrency, formatRelative } from "@/lib/utils";

const STATUS_META = {
  open: { label: "Open", color: "bg-blue-500" },
  approved: { label: "Approved", color: "bg-teal-500" },
  denied: { label: "Denied", color: "bg-red-500" },
  appealing: { label: "Appealing", color: "bg-amber-500" },
} as const;

export default function AnalyticsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    Promise.all([patientsAPI.list(), claimsAPI.list()])
      .then(([patientData, claimData]) => {
        setPatients(patientData);
        setClaims(claimData);
      })
      .catch((err: any) => setError(err?.message || "Unable to load analytics"))
      .finally(() => setLoading(false));
  }, []);

  const totalClaims = claims.length;
  const totalBilled = claims.reduce((sum, claim) => sum + Number(claim.amount), 0);
  const approvedCount = claims.filter((claim) => claim.status === "approved").length;
  const approvalRate = totalClaims > 0 ? Math.round((approvedCount / totalClaims) * 100) : 0;
  const avgClaimValue = totalClaims > 0 ? totalBilled / totalClaims : 0;

  const statusCounts = {
    open: claims.filter((claim) => claim.status === "open").length,
    approved: approvedCount,
    denied: claims.filter((claim) => claim.status === "denied").length,
    appealing: claims.filter((claim) => claim.status === "appealing").length,
  };

  const statusTotal = Object.values(statusCounts).reduce((sum, count) => sum + count, 0);

  const diagFrequency = claims.reduce((acc: Record<string, number>, claim) => {
    acc[claim.diagnosis_code] = (acc[claim.diagnosis_code] || 0) + 1;
    return acc;
  }, {});

  const topDiagnoses = Object.entries(diagFrequency)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const recentActivity = [...claims]
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
    .slice(0, 8);

  const patientMap = new Map(patients.map((patient) => [patient.id, patient]));
  const getPatientName = (claim: Claim) =>
    claim.patient_name || patientMap.get(claim.patient_id)?.name || "Unknown";

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-4">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="h-28 rounded-3xl bg-[#F3F4F6] animate-pulse" />
          ))}
        </div>
        <div className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
          <div className="h-72 rounded-3xl bg-[#F3F4F6] animate-pulse" />
          <div className="h-72 rounded-3xl bg-[#F3F4F6] animate-pulse" />
        </div>
        <div className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
          <div className="h-72 rounded-3xl bg-[#F3F4F6] animate-pulse" />
          <div className="h-72 rounded-3xl bg-[#F3F4F6] animate-pulse" />
        </div>
      </div>
    );
  }

  if (!loading && totalClaims === 0) {
    return <EmptyState message="No data yet" sub="Submit your first claim to see analytics here." />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">Analytics</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1">Platform overview and claim metrics.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-4">
        <StatCard
          label="Total Claims"
          value={totalClaims}
          trend="Claims tracked"
          icon="📊"
          iconBg="#F3F0FF"
          iconColor="#7C3AED"
        />
        <StatCard
          label="Total Billed"
          value={formatCurrency(totalBilled)}
          trend="Sum of all claims"
          icon="💰"
          iconBg="#F0FDF9"
          iconColor="#0D9488"
        />
        <StatCard
          label="Approval Rate"
          value={`${approvalRate}%`}
          trend="Approved claims"
          icon="✅"
          iconBg="#EFF6FF"
          iconColor="#2563EB"
        />
        <StatCard
          label="Avg Claim Value"
          value={formatCurrency(avgClaimValue)}
          trend="Per claim average"
          icon="📈"
          iconBg="#FFFBEB"
          iconColor="#D97706"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.5fr_0.9fr]">
        <div className="rounded-3xl border border-[var(--border)] bg-white p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">Claims by status</h2>
              <p className="text-sm text-[var(--text-muted)]">Overview of claim volume by status.</p>
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">Total {statusTotal}</span>
          </div>
          <div className="space-y-4">
            {(Object.keys(statusCounts) as Array<keyof typeof statusCounts>).map((status) => {
              const count = statusCounts[status];
              const pct = statusTotal > 0 ? Math.round((count / statusTotal) * 100) : 0;
              const color = STATUS_META[status].color;
              return (
                <div key={status} className="flex items-center gap-4">
                  <div className="w-20 text-xs text-[#6B7280]">{STATUS_META[status].label}</div>
                  <div className="flex-1 overflow-hidden rounded-full bg-[#F1F5F9] h-2.5">
                    <div className={`${color} h-2.5 rounded-full`} style={{ width: `${pct}%` }} />
                  </div>
                  <div className="w-10 text-right text-xs font-semibold text-[var(--text-primary)]">{count}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-[var(--border)] bg-white p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Approval rate</h2>
            <p className="text-sm text-[var(--text-muted)]">Claim approval ratio in the current dataset.</p>
          </div>
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-center">
            <div className="relative flex items-center justify-center">
              <div
                className="rounded-full"
                style={{
                  width: 132,
                  height: 132,
                  background: `conic-gradient(#0D9488 0% ${approvalRate}%, #F1F5F9 ${approvalRate}% 100%)`,
                }}
              >
                <div className="absolute inset-5 rounded-full bg-white flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl font-semibold text-[var(--text-primary)]">{approvalRate}%</p>
                    <p className="text-xs text-[var(--text-muted)]">Approved</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid w-full gap-3">
              <div className="rounded-2xl border border-[var(--border-soft)] bg-[#F9FAFB] p-4">
                <p className="text-xs text-[var(--text-muted)]">✅ Approved</p>
                <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">{approvedCount} ({totalClaims > 0 ? Math.round((approvedCount / totalClaims) * 100) : 0}%)</p>
              </div>
              <div className="rounded-2xl border border-[var(--border-soft)] bg-[#F9FAFB] p-4">
                <p className="text-xs text-[var(--text-muted)]">❌ Denied</p>
                <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">{statusCounts.denied} ({totalClaims > 0 ? Math.round((statusCounts.denied / totalClaims) * 100) : 0}%)</p>
              </div>
              <div className="rounded-2xl border border-[var(--border-soft)] bg-[#F9FAFB] p-4">
                <p className="text-xs text-[var(--text-muted)]">⏳ Pending</p>
                <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">{statusCounts.open + statusCounts.appealing} ({totalClaims > 0 ? Math.round(((statusCounts.open + statusCounts.appealing) / totalClaims) * 100) : 0}%)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.3fr_0.9fr]">
        <div className="rounded-3xl border border-[var(--border)] bg-white p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Top diagnosis codes</h2>
            <p className="text-sm text-[var(--text-muted)]">Most frequent claim diagnosis codes.</p>
          </div>
          <div className="space-y-4">
            {topDiagnoses.map(([code, count], index) => {
              const maxCount = topDiagnoses[0]?.[1] || 1;
              return (
                <div key={code} className="space-y-2">
                  <div className="flex items-center justify-between gap-4 text-sm text-[var(--text-primary)]">
                    <span className="font-semibold">#{index + 1}</span>
                    <span>{code}</span>
                    <span>{count} claim{count === 1 ? "" : "s"}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#F1F5F9]">
                    <div
                      className="h-2.5 rounded-full bg-[var(--purple)]"
                      style={{ width: `${(count / maxCount) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-[var(--border)] bg-white p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Recent activity</h2>
            <p className="text-sm text-[var(--text-muted)]">Latest claim updates from the platform.</p>
          </div>
          <div className="space-y-4">
            {recentActivity.map((claim) => (
              <div key={claim.id} className="rounded-3xl border border-[var(--border-soft)] bg-[#F9FAFB] p-4">
                <div className="flex items-start gap-3">
                  <Avatar name={getPatientName(claim)} size={36} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <p className="font-semibold text-[var(--text-primary)] truncate">{getPatientName(claim)}</p>
                      <Badge status={claim.status} />
                    </div>
                    <p className="text-sm text-[var(--text-muted)] mt-2">
                      {claim.diagnosis_code} · {formatCurrency(claim.amount)}
                    </p>
                  </div>
                  <div className="text-right text-xs text-[var(--text-muted)]">
                    {formatRelative(claim.updated_at)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}
    </div>
  );
}
