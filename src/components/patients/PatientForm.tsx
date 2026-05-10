import { useState } from "react";
import { Patient } from "@/types";

interface Props {
  onSubmit: (data: Omit<Patient, "id" | "created_at" | "created_by" | "created_by_name">) => Promise<void>;
}

export default function PatientForm({ onSubmit }: Props) {
  const [form, setForm] = useState({
    name: "",
    date_of_birth: "",
    email: "",
    phone: "",
    address: "",
    insurance_provider: "",
    insurance_id: "",
    medical_record_number: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await onSubmit(form);
    } catch (err: any) {
      setError(err?.message || "Unable to create patient");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white rounded-2xl border border-[var(--border)] p-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="block text-sm text-[var(--text-secondary)]">
          <span className="font-medium">Full name</span>
          <input
            value={form.name}
            onChange={(event) => handleChange("name", event.target.value)}
            required
            className="mt-2 w-full rounded-xl border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--purple)] focus:outline-none"
          />
        </label>
        <label className="block text-sm text-[var(--text-secondary)]">
          <span className="font-medium">Medical record #</span>
          <input
            value={form.medical_record_number}
            onChange={(event) => handleChange("medical_record_number", event.target.value)}
            required
            className="mt-2 w-full rounded-xl border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--purple)] focus:outline-none"
          />
        </label>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="block text-sm text-[var(--text-secondary)]">
          <span className="font-medium">Date of birth</span>
          <input
            type="date"
            value={form.date_of_birth}
            onChange={(event) => handleChange("date_of_birth", event.target.value)}
            required
            className="mt-2 w-full rounded-xl border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--purple)] focus:outline-none"
          />
        </label>
        <label className="block text-sm text-[var(--text-secondary)]">
          <span className="font-medium">Email</span>
          <input
            type="email"
            value={form.email}
            onChange={(event) => handleChange("email", event.target.value)}
            className="mt-2 w-full rounded-xl border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--purple)] focus:outline-none"
          />
        </label>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="block text-sm text-[var(--text-secondary)]">
          <span className="font-medium">Phone</span>
          <input
            value={form.phone}
            onChange={(event) => handleChange("phone", event.target.value)}
            className="mt-2 w-full rounded-xl border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--purple)] focus:outline-none"
          />
        </label>
        <label className="block text-sm text-[var(--text-secondary)]">
          <span className="font-medium">Address</span>
          <input
            value={form.address}
            onChange={(event) => handleChange("address", event.target.value)}
            className="mt-2 w-full rounded-xl border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--purple)] focus:outline-none"
          />
        </label>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="block text-sm text-[var(--text-secondary)]">
          <span className="font-medium">Insurance provider</span>
          <input
            value={form.insurance_provider}
            onChange={(event) => handleChange("insurance_provider", event.target.value)}
            className="mt-2 w-full rounded-xl border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--purple)] focus:outline-none"
          />
        </label>
        <label className="block text-sm text-[var(--text-secondary)]">
          <span className="font-medium">Insurance ID</span>
          <input
            value={form.insurance_id}
            onChange={(event) => handleChange("insurance_id", event.target.value)}
            className="mt-2 w-full rounded-xl border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--purple)] focus:outline-none"
          />
        </label>
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center rounded-xl bg-[var(--purple)] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6D28D9] disabled:opacity-50"
      >
        {loading ? "Creating patient..." : "Create patient"}
      </button>
    </form>
  );
}
