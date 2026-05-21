# PRISM Dashboard

Predictive Intelligence for Industrial Operations — Kerry Group Cikarang.

## Setup & Run

```bash
# 1. Install dependencies
npm install
# atau kalau pakai pnpm:
pnpm install

# 2. Jalankan dev server
npm run dev
# atau
pnpm dev
```

Buka **http://localhost:5173** di browser.

## Login

Login menerima **email & password apa saja** (simulasi).  
Contoh: `admin@prism.com` / `password123`

## Struktur Project

```
src/
├── app/
│   ├── components/
│   │   ├── DashboardPage.tsx     ← halaman utama dashboard
│   │   ├── LandingPage.tsx       ← landing page
│   │   ├── LoginPage.tsx         ← halaman login
│   │   ├── dashboard/
│   │   │   ├── AnalyticsTab.tsx
│   │   │   ├── MachinesTab.tsx
│   │   │   └── ReportsTab.tsx
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx
│   │   └── ui/                   ← shadcn/ui components
│   ├── contexts/
│   │   └── AuthContext.tsx
│   ├── App.tsx
│   └── routes.tsx
├── styles/
│   ├── index.css
│   ├── fonts.css
│   ├── tailwind.css
│   └── theme.css
└── main.tsx
```

## Tech Stack

- React 18 + TypeScript
- Vite 6
- Tailwind CSS v4
- shadcn/ui (Radix UI)
- Recharts
- React Router v7
- Lucide React icons
