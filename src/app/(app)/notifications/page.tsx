"use client";
import Link from "next/link";
import { useNotifications } from "@/hooks/useNotifications";

export default function NotificationsPage() {
  const { notifications, unread, markRead, markAllRead } = useNotifications();

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Notifications</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Stay on top of claim updates and activity.</p>
        </div>
        <button
          onClick={markAllRead}
          className="inline-flex items-center justify-center rounded-xl bg-[var(--purple)] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6D28D9]"
        >
          Mark all read
        </button>
      </div>

      <div className="rounded-3xl border border-[var(--border)] bg-white p-6">
        <div className="mb-5 flex items-center justify-between gap-4 rounded-2xl bg-[#F9FAFB] p-4 text-sm text-[var(--text-secondary)]">
          <div>{unread} unread notification{unread === 1 ? "" : "s"}</div>
          <div className="text-[var(--text-muted)]">Latest updates first</div>
        </div>
        <div className="space-y-3">
          {notifications.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-soft)] bg-[#F9FAFB] p-6 text-sm text-[var(--text-muted)]">
              No notifications yet.
            </div>
          ) : (
            notifications.map((notification) => {
              const target = notification.metadata?.claim_id ? `/claims` : undefined;
              return (
                <div
                  key={notification.id}
                  className={`rounded-2xl border px-4 py-4 transition-colors ${
                    notification.read ? "border-[var(--border-soft)] bg-white" : "border-[var(--purple)] bg-[var(--purple-soft)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        {!notification.read && <span className="h-2 w-2 rounded-full bg-[#7C3AED]" />}
                        {target ? (
                          <Link href={target} className="font-semibold text-[var(--text-primary)] hover:underline">
                            {notification.message}
                          </Link>
                        ) : (
                          <p className="font-semibold text-[var(--text-primary)]">{notification.message}</p>
                        )}
                      </div>
                      <p className="mt-2 text-sm text-[var(--text-muted)]">{new Date(notification.created_at).toLocaleString()}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center">
                      <span className="text-xs uppercase tracking-wide text-[var(--text-secondary)]">
                        {notification.read ? "Read" : "New"}
                      </span>
                      {!notification.read ? (
                        <button
                          type="button"
                          onClick={() => markRead(notification.id)}
                          className="rounded-full border border-[#C4B5FD] bg-[#EEF2FF] px-3 py-1 text-xs font-semibold text-[#5B21B6] hover:bg-[#E0E7FF]"
                        >
                          Mark as read
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
