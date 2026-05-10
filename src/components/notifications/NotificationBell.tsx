"use client";
import Link from "next/link";
import { useNotifications } from "@/hooks/useNotifications";

export default function NotificationBell() {
  const { unread } = useNotifications();

  return (
    <Link
      href="/notifications"
      className="relative w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-sm hover:bg-gray-50 transition-colors"
    >
      🔔
      {unread > 0 && (
        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
      )}
    </Link>
  );
}
