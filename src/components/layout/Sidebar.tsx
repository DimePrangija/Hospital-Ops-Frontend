"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useNotifications } from "@/hooks/useNotifications";

const NAV = [
  {
    section: "Overview",
    items: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Analytics", href: "/analytics" },
    ],
  },
  {
    section: "Clinical",
    items: [
      { label: "Patients", href: "/patients" },
      { label: "Documents", href: "/documents" },
    ],
  },
  {
    section: "Billing",
    items: [
      { label: "Claims", href: "/claims" },
      { label: "Notifications", href: "/notifications" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { unread } = useNotifications();

  return (
    <div className="w-[220px] bg-[var(--navy)] flex flex-col flex-shrink-0 h-full">
      <div className="p-4 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-7 h-7 bg-[var(--purple)] rounded-lg flex items-center justify-center">
            <span className="text-white text-xs font-bold">H</span>
          </div>
          <div>
            <div className="text-white text-sm font-semibold tracking-tight">HospitalOS</div>
            <div className="text-[#4B5563] text-[10px] font-medium uppercase tracking-widest">Operations</div>
          </div>
        </div>

        {user && (
          <div className="flex items-center gap-2 px-2.5 py-2 bg-white/[0.04] rounded-lg border border-white/[0.06]">
            <div className="w-6 h-6 rounded-full bg-[var(--purple)] flex items-center justify-center text-white text-[10px] font-semibold flex-shrink-0">
              {user.name.charAt(0)}
            </div>
            <div>
              <p className="text-[#E2E8F0] text-xs font-medium leading-none">{user.name}</p>
              <p className="text-[#6B7280] text-[10px] uppercase tracking-wide mt-0.5">{user.role}</p>
            </div>
          </div>
        )}
      </div>

      <nav className="flex-1 p-2 overflow-y-auto">
        {NAV.map((section) => (
          <div key={section.section} className="mb-4">
            <p className="text-[10px] font-semibold text-[#374151] uppercase tracking-widest px-2 mb-1.5">
              {section.section}
            </p>
            {section.items.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium mb-0.5 transition-colors ${
                    active
                      ? "bg-[rgba(124,58,237,0.12)] text-[var(--purple-text)]"
                      : "text-[#6B7280] hover:bg-white/[0.04] hover:text-[#9CA3AF]"
                  }`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${active ? "bg-[var(--purple-text)]" : "bg-current"}`} />
                  {item.label}
                  {item.label === "Notifications" && unread > 0 && (
                    <span className="ml-auto bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                      {unread}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="p-2 border-t border-white/[0.06]">
        <button
          onClick={logout}
          className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-[#6B7280] hover:bg-white/[0.04] hover:text-[#9CA3AF] transition-colors"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-current flex-shrink-0" />
          Sign out
        </button>
      </div>
    </div>
  );
}
