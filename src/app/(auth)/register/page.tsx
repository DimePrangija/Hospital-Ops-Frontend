"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authAPI } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("doctor");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await authAPI.register({ email, password, name, role });
      router.push("/login");
    } catch (err: any) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[var(--navy)] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3 mb-8 justify-center">
          <div className="w-9 h-9 bg-[var(--purple)] rounded-xl flex items-center justify-center">
            <span className="text-white text-sm font-bold">H</span>
          </div>
          <div>
            <div className="text-white font-semibold tracking-tight">HospitalOS</div>
            <div className="text-[#4B5563] text-xs uppercase tracking-widest">Operations Platform</div>
          </div>
        </div>

        <div className="bg-[#111318] border border-white/[0.08] rounded-2xl p-7">
          <h1 className="text-white text-lg font-semibold mb-1">Create account</h1>
          <p className="text-[#6B7280] text-sm mb-6">Register to access the operations dashboard</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#9CA3AF] mb-1.5">Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#4B5563] focus:outline-none focus:border-[var(--purple)] transition-colors"
                placeholder="Jane Doe"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#9CA3AF] mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#4B5563] focus:outline-none focus:border-[var(--purple)] transition-colors"
                placeholder="you@hospital.com"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#9CA3AF] mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#4B5563] focus:outline-none focus:border-[var(--purple)] transition-colors"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#9CA3AF] mb-1.5">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[var(--purple)] transition-colors"
              >
                <option value="admin">Admin</option>
                <option value="doctor">Doctor</option>
                <option value="billing">Billing</option>
              </select>
            </div>
            {error && <p className="text-red-400 text-xs">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[var(--purple)] hover:bg-[#6D28D9] text-white font-semibold py-2.5 rounded-lg text-sm transition-colors disabled:opacity-50"
            >
              {loading ? "Registering..." : "Create account"}
            </button>
          </form>

          <p className="text-[#6B7280] text-xs text-center mt-5">
            Already have an account?{' '}
            <Link href="/login" className="text-[var(--purple-text)] hover:text-[var(--purple)]">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
