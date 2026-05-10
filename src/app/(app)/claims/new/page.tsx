"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { patientsAPI, claimsAPI } from "@/lib/api";

interface PatientOption {
  id: string;
  name: string;
}

export default function NewClaimPage() {
  const router = useRouter();
  const [patients, setPatients] = useState<PatientOption[]>([]);
  const [patientId, setPatientId] = useState("");
  const [diagnosisCode, setDiagnosisCode] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    patientsAPI.list().then((data) => {
      const options = data.map((patient: any) => ({ id: patient.id, name: patient.name }));
      setPatients(options);
      if (options.length > 0) setPatientId(options[0].id);
    });
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await claimsAPI.create({
        patient_id: patientId,
        diagnosis_code: diagnosisCode,
        amount: Number(amount),
        description,
      });
      router.push("/claims");
    } catch (err: any) {
      setError(err?.message || "Unable to create claim");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--navy)] flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-[rgba(255,255,255,0.05)] border border-white/[0.08] rounded-3xl p-8">
          <h1 className="text-2xl font-semibold text-white mb-2">New claim</h1>
          <p className="text-sm text-[#9CA3AF] mb-6">Create a claim to track authorization and payout status.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block text-sm text-[#9CA3AF]">
              <span className="font-medium text-white">Patient</span>
              <select
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                required
                className="mt-3 w-full rounded-2xl border border-white/[0.12] bg-[rgba(255,255,255,0.06)] px-4 py-3 text-sm text-white outline-none focus:border-[var(--purple)] focus:ring-2 focus:ring-[rgba(124,58,237,0.18)]"
              >
                {patients.map((patient) => (
                  <option key={patient.id} value={patient.id} className="bg-[var(--navy)] text-white">
                    {patient.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-sm text-[#9CA3AF]">
              <span className="font-medium text-white">Diagnosis code</span>
              <input
                value={diagnosisCode}
                onChange={(e) => setDiagnosisCode(e.target.value)}
                required
                className="mt-3 w-full rounded-2xl border border-white/[0.12] bg-[rgba(255,255,255,0.06)] px-4 py-3 text-sm text-white outline-none focus:border-[var(--purple)] focus:ring-2 focus:ring-[rgba(124,58,237,0.18)]"
                placeholder="e.g. J45.909"
              />
            </label>

            <label className="block text-sm text-[#9CA3AF]">
              <span className="font-medium text-white">Amount</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="0"
                step="0.01"
                className="mt-3 w-full rounded-2xl border border-white/[0.12] bg-[rgba(255,255,255,0.06)] px-4 py-3 text-sm text-white outline-none focus:border-[var(--purple)] focus:ring-2 focus:ring-[rgba(124,58,237,0.18)]"
                placeholder="0.00"
              />
            </label>

            <label className="block text-sm text-[#9CA3AF]">
              <span className="font-medium text-white">Description</span>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                required
                className="mt-3 w-full rounded-2xl border border-white/[0.12] bg-[rgba(255,255,255,0.06)] px-4 py-3 text-sm text-white outline-none focus:border-[var(--purple)] focus:ring-2 focus:ring-[rgba(124,58,237,0.18)]"
                placeholder="Add any relevant notes for the claim"
              />
            </label>

            {error && <p className="text-sm text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={loading || !patientId}
              className="w-full rounded-2xl bg-[var(--purple)] px-4 py-3 text-sm font-semibold text-white hover:bg-[#6D28D9] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Submitting claim..." : "Submit claim"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
