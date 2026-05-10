"use client";
import { useState, useEffect } from "react";
import { notificationsAPI } from "@/lib/api";
import { wsManager } from "@/lib/websocket";
import { Notification } from "@/types";

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const unread = notifications.filter((n) => !n.read).length;

  async function load() {
    try {
      const data = await notificationsAPI.list();
      setNotifications(data);
    } catch {
      setNotifications([]);
    }
  }

  useEffect(() => {
    load();
    const unsub = wsManager.subscribe((msg) => {
      if (msg.type === "notification" && msg.data) {
        setNotifications((prev) => [msg.data, ...prev]);
      }
    });
    return unsub;
  }, []);

  async function markRead(id: string) {
    await notificationsAPI.markRead(id);
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  async function markAllRead() {
    await notificationsAPI.markAllRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  return { notifications, unread, markRead, markAllRead, reload: load };
}
