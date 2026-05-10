"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useNotifications } from "@/hooks/useNotifications";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/patients": "Patients",
  "/claims": "Claims",
  "/documents": "Documents",
  "/notifications": "Notifications",
};

const PAGE_ACTIONS: Record<string, { label: string; href: string }> = {
  "/patients": { label: "+ New Patient", href: "/patients/new" },
  "/claims": { label: "+ New Claim", href: "/claims/new" },
};

export default function Topbar() {
  const pathname = usePathname();
  const { unread } = useNotifications();

  const base = "/" + pathname.split("/")[1];
  const title = PAGE_TITLES[base] || "HospitalOS";
  const action = PAGE_ACTIONS[base];

  return (
    <div className="bg-white h-[52px] flex items-center justify-between px-6 border-b border-[var(--border)] flex-shrink-0">
      <div className="flex items-center gap-1.5 text-sm">
        <span className="text-[#9CA3AF]">HospitalOS</span>
        <span className="text-[#D1D5DB]">/</span>
        <span className="text-[var(--text-primary)] font-semibold">{title}</span>
      </div>
      <div className="flex items-center gap-2.5">
        <Link
          href="/notifications"
          className="relative w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-sm hover:bg-gray-50 transition-colors"
        >
          🔔
          {unread > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          )}
        </Link>
        {action && (
          <Link
            href={action.href}
            className="bg-[var(--purple)] text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg hover:bg-[#6D28D9] transition-colors"
          >
            {action.label}
          </Link>
        )}
      </div>
    </div>
  );
}
