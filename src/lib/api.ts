import { getToken } from "@/lib/auth";

const BASE = process.env.NEXT_PUBLIC_API_URL || "";

type RequestInitWithBody = RequestInit & { body?: BodyInit };

async function request<T>(path: string, options: RequestInitWithBody = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Request failed" }));
    throw new Error(err.error || "Request failed");
  }

  return res.json();
}

export const authAPI = {
  login: (email: string, password: string) =>
    request<{ user: any; token: string }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  register: (data: { email: string; password: string; name: string; role: string }) =>
    request<{ user: any; token: string }>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  me: () => request<any>("/api/auth/me"),
};

export const patientsAPI = {
  list: (search?: string) =>
    request<any[]>(`/api/patients${search ? `?search=${encodeURIComponent(search)}` : ""}`),
  get: (id: string) => request<any>(`/api/patients/${id}`),
  create: (data: any) =>
    request<any>("/api/patients", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: any) =>
    request<any>(`/api/patients/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  delete: (id: string) => request<any>(`/api/patients/${id}`, { method: "DELETE" }),
};

export const claimsAPI = {
  list: (status?: string) =>
    request<any[]>(`/api/claims${status ? `?status=${encodeURIComponent(status)}` : ""}`),
  get: (id: string) => request<any>(`/api/claims/${id}`),
  create: (data: any) =>
    request<any>("/api/claims", { method: "POST", body: JSON.stringify(data) }),
  approve: (id: string) => request<any>(`/api/claims/${id}/approve`, { method: "PATCH" }),
  deny: (id: string) => request<any>(`/api/claims/${id}/deny`, { method: "PATCH" }),
  appeal: (id: string) => request<any>(`/api/claims/${id}/appeal`, { method: "PATCH" }),
};

export const documentsAPI = {
  list: (patientId: string) => request<any[]>(`/api/documents/${patientId}`),
  upload: async (patientId: string, file: File, docType: string) => {
    const token = getToken();
    const form = new FormData();
    form.append("file", file);
    form.append("patient_id", patientId);
    form.append("doc_type", docType);
    const res = await fetch(`${BASE}/api/documents/upload`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: form,
    });
    if (!res.ok) throw new Error("Upload failed");
    return res.json();
  },
};

export const notificationsAPI = {
  list: () => request<any[]>("/api/notifications"),
  markRead: (id: string) => request<any>(`/api/notifications/${id}/read`, { method: "PATCH" }),
  markAllRead: () => request<any>("/api/notifications/read-all", { method: "PATCH" }),
};
