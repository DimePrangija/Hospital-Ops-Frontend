"use client";
import { useEffect, useState } from "react";
import { claimsAPI } from "@/lib/api";
import { Claim } from "@/types";
import ClaimFilters from "@/components/claims/ClaimFilters";
import ClaimCard from "@/components/claims/ClaimCard";
import EmptyState from "@/components/ui/EmptyState";

export default function ClaimsPage() {
  const [status, setStatus] = useState("");
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchClaims = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await claimsAPI.list(status);
      setClaims(data);
    } catch (err: any) {
      setError(err.message || "Unable to load claims");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClaims();
  }, [status]);

  const handleAction = async (id: string, action: "approve" | "deny" | "appeal") => {
    try {
      if (action === "approve") await claimsAPI.approve(id);
      if (action === "deny") await claimsAPI.deny(id);
      if (action === "appeal") await claimsAPI.appeal(id);
      await fetchClaims();
    } catch {
      // ignore action errors for now
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Claims</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Review and manage claim status.</p>
        </div>
        <ClaimFilters value={status} onChange={setStatus} />
      </div>

      {loading ? (
        <div className="rounded-3xl border border-[var(--border)] bg-white p-8 text-center text-sm text-[var(--text-muted)]">
          Loading claims…
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">{error}</div>
      ) : claims.length > 0 ? (
        <div className="grid gap-4 xl:grid-cols-2">
          {claims.map((claim) => (
            <ClaimCard key={claim.id} claim={claim} onAction={handleAction} />
          ))}
        </div>
      ) : (
        <EmptyState message="No claims available" sub="Try a different filter or create a new claim." />
      )}
    </div>
  );
}
