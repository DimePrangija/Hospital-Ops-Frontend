"use client";
import { useState } from "react";
import Link from "next/link";
import PatientRow from "@/components/patients/PatientRow";
import { usePatients } from "@/hooks/usePatients";
import EmptyState from "@/components/ui/EmptyState";

export default function PatientsPage() {
  const [search, setSearch] = useState("");
  const { patients, loading } = usePatients(search);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Patients</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Search and manage patient records.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search patients"
            className="w-full min-w-[220px] rounded-xl border border-[var(--border)] bg-white px-4 py-2 text-sm focus:border-[var(--purple)] focus:outline-none"
          />
          <Link
            href="/patients/new"
            className="inline-flex items-center justify-center rounded-xl bg-[var(--purple)] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6D28D9]"
          >
            + New Patient
          </Link>
        </div>
      </div>

      <div className="grid gap-4">
        {loading ? (
          <div className="rounded-2xl border border-[var(--border)] bg-white p-8 text-center text-sm text-[var(--text-muted)]">
            Loading patients…
          </div>
        ) : patients.length > 0 ? (
          patients.map((patient) => <PatientRow key={patient.id} patient={patient} />)
        ) : (
          <EmptyState message="No patients found" sub="Create a new patient record to get started." />
        )}
      </div>
    </div>
  );
}
