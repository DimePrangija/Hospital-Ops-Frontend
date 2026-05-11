# HospitalOS — Frontend

A full stack hospital operations dashboard built to unify patient management, insurance claims, and internal communications for hospital staff. Built with Next.js 14, Tailwind CSS, and TypeScript. Deployed on Vercel.

**Live App:** https://hospital-ops-frontend.vercel.app/login

**Backend Repo:** https://github.com/DimePrangija/Hospital-Ops-Backend

---

## Features

- **JWT Authentication** with three role types — admin, doctor, and billing — each with different access levels enforced on both the frontend and backend
- **Patient Registry** — create, view, search, and manage patient records with insurance and contact information
- **Claims Management** — submit, approve, deny, and appeal insurance claims with real-time status updates
- **Document Uploads** — upload PDFs and images tied to patients, stored in Cloudflare R2
- **Real-Time Notifications** — live WebSocket push notifications when claim statuses change, with unread badge tracking
- **Analytics Dashboard** — claims breakdown by status, approval rate, top diagnosis codes, and recent activity

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Language | TypeScript |
| Auth | JWT (stored in localStorage) |
| Real-time | WebSocket (native API) |
| Deployment | Vercel |

---

## Getting Started

### Prerequisites

- Node.js 18+
- The backend running and accessible (see [Backend Repo](https://github.com/DimePrangija/Hospital-Ops-Backend))

### Installation

```bash
git clone https://github.com/DimePrangija/Hospital-Ops-Frontend.git
cd Hospital-Ops-Frontend
npm install
```

### Environment Variables

Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_API_URL=https://hospital-ops-backend-production.up.railway.app
NEXT_PUBLIC_WS_URL=wss://hospital-ops-backend-production.up.railway.app
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Test Credentials

| Role | Email | Password |
|---|---|---|
| Admin | admin@hospital.com | Admin1234! |
| Doctor | doctor@hospital.com | Doctor123! |
| Billing | billing@hospital.com | Billing123! |

---

## Project Structure

```
src/
├── app/
│   ├── (auth)/          ← Login and register pages
│   └── (app)/           ← Protected app pages with sidebar layout
│       ├── dashboard/
│       ├── patients/
│       ├── claims/
│       ├── documents/
│       ├── analytics/
│       └── notifications/
├── components/
│   ├── layout/          ← Sidebar and Topbar
│   └── ui/              ← Badge, Avatar, StatCard, EmptyState
├── hooks/               ← useAuth, useNotifications
├── lib/                 ← api.ts, auth.ts, websocket.ts, utils.ts
└── types/               ← Shared TypeScript interfaces
```

---

## Role Permissions

| Action | Admin | Doctor | Billing |
|---|---|---|---|
| View patients | ✅ | ✅ | ✅ |
| Create patients | ✅ | ✅ | ❌ |
| Submit claims | ✅ | ❌ | ✅ |
| Approve / Deny claims | ✅ | ❌ | ✅ |
| Appeal claims | ✅ | ✅ | ✅ |
| Upload documents | ✅ | ✅ | ✅ |
| View all claims | ✅ | ❌ | ✅ |
| View own patients' claims | ✅ | ✅ | ✅ |

---

## Deployment

Deployed on Vercel. Environment variables are set in the Vercel dashboard under Settings → Environment Variables.

After deploying, update `FRONTEND_URL` in the Railway backend service to match your Vercel domain so CORS is correctly configured.

---

## Related

- [Backend Repo](https://github.com/DimePrangija/Hospital-Ops-Backend) — Node.js + Express + PostgreSQL + WebSockets
