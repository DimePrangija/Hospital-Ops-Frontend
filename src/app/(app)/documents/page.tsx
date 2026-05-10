"use client";
import { useEffect, useState } from "react";
import { patientsAPI, documentsAPI } from "@/lib/api";
import { Patient, Document } from "@/types";
import EmptyState from "@/components/ui/EmptyState";

export default function DocumentsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [docType, setDocType] = useState("insurance_card");
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    patientsAPI.list().then((data) => {
      setPatients(data);
      if (data[0]) setSelectedPatient(data[0].id);
    });
  }, []);

  useEffect(() => {
    if (!selectedPatient) return;
    setLoading(true);
    documentsAPI.list(selectedPatient).then(setDocuments).catch(() => setDocuments([])).finally(() => setLoading(false));
  }, [selectedPatient]);

  const handleUpload = async () => {
    if (!selectedPatient || !file) return;
    setUploading(true);
    setError(null);
    try {
      await documentsAPI.upload(selectedPatient, file, docType);
      setFile(null);
      setDocType("insurance_card");
      const docs = await documentsAPI.list(selectedPatient);
      setDocuments(docs);
    } catch (err: any) {
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Documents</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1">Upload and review patient documents.</p>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <div className="rounded-3xl border border-[var(--border)] bg-white p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-[var(--text-secondary)]">
              <span className="font-medium">Patient</span>
              <select
                value={selectedPatient}
                onChange={(e) => setSelectedPatient(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--purple)] focus:outline-none"
              >
                {patients.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm text-[var(--text-secondary)]">
              <span className="font-medium">Document type</span>
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--purple)] focus:outline-none"
              >
                <option value="insurance_card">Insurance card</option>
                <option value="lab_result">Lab result</option>
                <option value="referral">Referral</option>
                <option value="prior_auth">Prior authorization</option>
                <option value="other">Other</option>
              </select>
            </label>
          </div>
          <div className="mt-4">
            <label className="block text-sm text-[var(--text-secondary)]">
              <span className="font-medium">File</span>
              <input
                type="file"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                className="mt-2 w-full text-sm"
              />
            </label>
            {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
            <button
              type="button"
              onClick={handleUpload}
              disabled={uploading || !file || !selectedPatient}
              className="mt-4 inline-flex items-center justify-center rounded-xl bg-[var(--purple)] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6D28D9] disabled:opacity-50"
            >
              {uploading ? "Uploading..." : "Upload document"}
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-[var(--border)] bg-white p-6">
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">Recent uploads</h2>
          <p className="text-sm text-[var(--text-muted)] mt-1">Documents are grouped by selected patient.</p>
          <div className="mt-6 space-y-3">
            {loading ? (
              <p className="rounded-2xl bg-[#F9FAFB] p-6 text-sm text-[var(--text-muted)]">Loading documents…</p>
            ) : documents.length > 0 ? (
              documents.map((document) => (
                <a
                  key={document.id}
                  href={document.file_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[var(--border-soft)] bg-[#F9FAFB] px-4 py-3 text-sm transition-colors hover:bg-[#F3F4F6]"
                >
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">{document.file_name}</p>
                    <p className="text-[var(--text-muted)]">{document.doc_type || document.file_type || "Document"}</p>
                  </div>
                  <span className="text-[var(--purple)]">Open</span>
                </a>
              ))
            ) : (
              <EmptyState message="No documents uploaded" sub="Upload a document to populate this list." />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
