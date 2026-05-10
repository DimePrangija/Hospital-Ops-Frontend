"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { patientsAPI, documentsAPI } from "@/lib/api";
import { Patient, Document, Claim } from "@/types";
import EmptyState from "@/components/ui/EmptyState";

const TABS = ["claims", "documents"] as const;

type Tab = (typeof TABS)[number];

export default function PatientDetailPage() {
  const params = useParams();
  const patientId = params?.id as string;
  const [patient, setPatient] = useState<Patient | null>(null);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [activeTab, setActiveTab] = useState<Tab>("claims");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!patientId) return;
    setLoading(true);
    patientsAPI
      .get(patientId)
      .then((data) => {
        setPatient(data);
      })
      .finally(() => setLoading(false));
    documentsAPI.list(patientId).then(setDocuments).catch(() => setDocuments([]));
  }, [patientId]);

  if (loading) {
    return <p className="text-sm text-[var(--text-muted)]">Loading patient…</p>;
  }

  if (!patient) {
    return <EmptyState message="Patient not found" />;
  }

  const claimCount = patient.claims?.length ?? 0;
  const documentCount = documents.length;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="rounded-3xl border border-[var(--border)] bg-white p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold text-[var(--text-primary)]">{patient.name}</p>
            <p className="text-sm text-[var(--text-muted)]">{patient.email || "No email provided"}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#F9FAFB] p-4 text-sm">
              <p className="font-semibold text-[var(--text-primary)]">{claimCount}</p>
              <p className="text-[var(--text-muted)]">Claims</p>
            </div>
            <div className="rounded-2xl bg-[#F9FAFB] p-4 text-sm">
              <p className="font-semibold text-[var(--text-primary)]">{documentCount}</p>
              <p className="text-[var(--text-muted)]">Documents</p>
            </div>
            <div className="rounded-2xl bg-[#F9FAFB] p-4 text-sm">
              <p className="font-semibold text-[var(--text-primary)]">{patient.medical_record_number}</p>
              <p className="text-[var(--text-muted)]">MRN</p>
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-[#F9FAFB] p-4 text-sm">
            <p className="font-semibold text-[var(--text-primary)]">DOB</p>
            <p className="text-[var(--text-muted)]">{patient.date_of_birth}</p>
          </div>
          <div className="rounded-2xl bg-[#F9FAFB] p-4 text-sm">
            <p className="font-semibold text-[var(--text-primary)]">Phone</p>
            <p className="text-[var(--text-muted)]">{patient.phone || "—"}</p>
          </div>
          <div className="rounded-2xl bg-[#F9FAFB] p-4 text-sm">
            <p className="font-semibold text-[var(--text-primary)]">Insurance</p>
            <p className="text-[var(--text-muted)]">{patient.insurance_provider || "None"}</p>
          </div>
          <div className="rounded-2xl bg-[#F9FAFB] p-4 text-sm">
            <p className="font-semibold text-[var(--text-primary)]">Created</p>
            <p className="text-[var(--text-muted)]">{new Date(patient.created_at).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-[var(--border)] bg-white">
        <div className="flex items-center gap-2 border-b border-[var(--border-soft)] p-3">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                activeTab === tab
                  ? "bg-[var(--purple-light)] text-[var(--purple)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "claims" ? `Claims (${claimCount})` : `Documents (${documentCount})`}
            </button>
          ))}
        </div>
        <div className="p-6">
          {activeTab === "claims" ? (
            <div className="space-y-4">
              {(patient.claims && patient.claims.length > 0) ? (
                patient.claims.map((claim: Claim) => (
                  <div key={claim.id} className="rounded-2xl border border-[var(--border-soft)] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold text-[var(--text-primary)]">{claim.diagnosis_code}</p>
                        <p className="text-sm text-[var(--text-muted)]">{claim.description || "No description"}</p>
                      </div>
                      <span className="text-sm text-[var(--text-muted)]">{new Date(claim.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3 text-sm text-[var(--text-muted)]">
                      <span>{claim.amount.toLocaleString("en-US", { style: "currency", currency: "USD" })}</span>
                      <span className="rounded-full bg-[#F3F4F6] px-2 py-1 text-[var(--text-secondary)]">{claim.status}</span>
                    </div>
                  </div>
                ))
              ) : (
                <EmptyState message="No claims here yet" sub="Claims submitted for this patient will appear here." />
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {documents.length > 0 ? (
                documents.map((document) => (
                  <a
                    key={document.id}
                    href={document.file_url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-[var(--border-soft)] bg-[#F9FAFB] p-4 hover:bg-[#F3F4F6] transition-colors"
                  >
                    <div>
                      <p className="font-semibold text-[var(--text-primary)]">{document.file_name}</p>
                      <p className="text-sm text-[var(--text-muted)]">{document.doc_type || document.file_type || "Document"}</p>
                    </div>
                    <span className="text-[var(--purple)] text-sm">Open</span>
                  </a>
                ))
              ) : (
                <EmptyState message="No documents yet" sub="Upload documents for this patient from the Documents page." />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
