"use client";
import { useRouter } from "next/navigation";
import PatientForm from "@/components/patients/PatientForm";
import { patientsAPI } from "@/lib/api";

export default function NewPatientPage() {
  const router = useRouter();

  async function handleCreate(data: any) {
    await patientsAPI.create(data);
    router.push("/patients");
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Add new patient</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1">Capture patient details and start tracking claims.</p>
      </div>
      <PatientForm onSubmit={handleCreate} />
    </div>
  );
}
