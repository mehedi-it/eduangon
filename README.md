# EduAngon (এডুঅঙ্গন) — Multi-Stream Educational & Coaching ERP

> **Unified School, Madrasah & Coaching Center Management Platform** — Engineered by **[Mehedi IT Solution](https://mehediit.com)** (`mehediit.com`) on Next.js 16 + Cloudflare Workers.

[![Next.js 16](https://img.shields.io/badge/Next.js-16.4-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=0F172A)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers%20(OpenNext)-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://opennext.js.org/cloudflare)
[![Cloudflare D1](https://img.shields.io/badge/Database-D1%20SQLite-0051C3?style=flat-square&logo=sqlite&logoColor=white)](https://developers.cloudflare.com/d1/)
[![Offline-First PWA](https://img.shields.io/badge/PWA-100%25%20Offline--First-7C3AED?style=flat-square)](https://web.dev/progressive-web-apps/)
[![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)](https://github.com/mehedi-it/eduangon/actions)

### Live Production Demo & 1-Click HR Access

- **Live Production URL:** **[https://eduangon.mehedi-it-solution.workers.dev/](https://eduangon.mehedi-it-solution.workers.dev/)**
- **Public Source Repository:** **[https://github.com/mehedi-it/eduangon](https://github.com/mehedi-it/eduangon)**

The root entry (`/`) opens directly on the **Unified Royal Purple Login Gate** with stream selection (`School`, `Madrasa`, `Coaching`) and **1-Click Demo Role Login** buttons:

| Role | Demo Email | Access Scope & Capabilities |
| :--- | :--- | :--- |
| **Principal / Admin** | `principal@eduangon.com` | Executive Dashboard, Admissions, Exam Results, HR Payroll, Settings & Super-Admin |
| **Teacher / Faculty** | `teacher@eduangon.com` | Class Routine, Daily Attendance, OMR Scanner & Marksheet Grading |
| **Accountant / Staff** | `accounts@eduangon.com` | Monthly Tuition Fee Collection, Due Tracking, Lillah Fund & Receipt Printing |

---

## Executive Summary & Target Audience

**Target Audience:** Primary/secondary schools, Qawmi & Alia madrasahs, colleges, and academic coaching centers across Bangladesh.

Most educational ERPs force institutions into rigid single-stream templates that break when applied to madrasahs (Hifz, Lillah fund, residential dormitory, Hijri sessions) or coaching centers (batch scheduling, OMR negative marking, monthly fee collection). **EduAngon (এডুঅঙ্গন)** isolates **School**, **Madrasa**, and **Coaching** workflows inside one edge-deployed Next.js 16 platform with **Bangla-first `Noto Serif Bengali` typography** and **Offline-First PWA** resilience.

---

## Core Modules & Feature Matrix

| Stream / Module | Key Capabilities |
| :--- | :--- |
| **Academic School & College** | Digital admission, class/section routines, attendance, GPA marksheets, admit cards, ID cards & certificates |
| **Madrasa & Residential** | Hijri session tracking, Hifz progress logs, dormitory/boarding allocation, out-pass & Lillah fund ledger |
| **Coaching & Admission** | Batch scheduling, OMR optical sheet scanner with negative marking, merit lottery & teacher honorarium |
| **Fee Collection & Payroll** | Automated monthly tuition billing, due alerts, receipt printing, staff & faculty payroll |
| **Offline PWA & Backup** | Service Worker app-shell caching, Dexie.js IndexedDB mirror, `<1ms` student search & JSON backup/restore |

---

## Why Choose EduAngon? (vs. Traditional Software)

| Capability | Traditional PHP / Legacy School ERP | EduAngon Edge PWA |
| :--- | :--- | :--- |
| **Multi-Stream Isolation** | Separate software needed for School vs. Coaching | **3 Isolated Editions** (`School`, `Madrasa`, `Coaching`) in one app |
| **Bangla Readability** | Cramped 12px–13px fallback fonts | **Standardized `16px+` `Noto Serif Bengali`** + `Inter` typography |
| **Offline Continuity** | Fails completely during rural/campus outages | **Service Worker + Dexie.js** local cache & outbox sync |
| **Edge Performance & Cost** | Slow shared cPanel hosting (`$10–$50/mo`) | **Global Cloudflare Workers Edge** (`$0/mo` free-tier optimized) |
| **Disaster Recovery** | Manual phpMyAdmin exports | **1-Click Full JSON Backup & Restore** in header & `/settings` |

---

## System & Offline-First Sync Architecture

```mermaid
flowchart LR
    UI["Next.js 16 App Router UI"] <--> RAM["<1ms In-Memory RAM Student Search Index"]
    RAM <--> IDB["Dexie.js IndexedDB Mirror + sync_queue Outbox"]
    SW["Custom Service Worker (sw.js App Shell Cache)"] --> UI
    IDB -- "5-Min Batched Flush / Online Event / Sync Now" --> API["POST /api/sync (Next.js Edge Route)"]
    API --> D1["Single-Transaction db.batch() -> Cloudflare D1 SQLite"]
```

---

## End-to-End CI/CD & Deployment Pipeline

```mermaid
flowchart LR
    DEV["Developer Commit"] --> GH["GitHub main Branch"]
    GH --> ACT["GitHub Actions (Node 22)"]
    ACT --> TC["npm run typecheck (tsc --noEmit)"]
    TC --> BUILD["opennextjs-cloudflare build (Next.js 16 Turbopack)"]
    BUILD --> MIG["wrangler d1 execute --remote (migrations)"]
    MIG --> DEPLOY["opennextjs-cloudflare deploy -> Cloudflare Workers"]
    DEPLOY --> PWA["Installable PWA Clients (Desktop & Mobile)"]
```

---

## Complete Technical Stack & Folder Structure

- **Frontend:** Next.js 16.4 (App Router), React 19, TypeScript 7, Tailwind CSS v4, Lucide Icons
- **PWA & Offline Sync:** Web App Manifest (`manifest.webmanifest`), custom `public/sw.js`, `usePwaInstall`, Dexie.js 4, 5-minute batched outbox sync, JSON backup/restore
- **Edge Backend:** `@opennextjs/cloudflare` on Cloudflare Workers, Cloudflare D1 (SQLite)

```text
EduAngon/
├── .github/workflows/deploy.yml   # Node 22 + OpenNext Cloudflare CI/CD
├── public/                        # manifest.webmanifest, sw.js, PWA SVG icons
├── schema.sql & seed.sql          # Multi-edition D1 SQLite schema & seed
└── src/
    ├── app/
    │   ├── page.tsx               # Mandatory Unified Royal Purple Login Gate (/)
    │   ├── (dashboard)/           # AuthGuard-protected ERP modules & /settings backup
    │   └── api/                   # students, attendance, fees, setup, sync (D1 batch)
    ├── db/                        # localDb.ts (Dexie) + searchIndex.ts
    ├── hooks/                     # usePwaInstall.ts + useSyncStatus.ts
    └── lib/                       # db.ts, editions.ts, syncEngine.ts
```

---

## Local Development & Deployment Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Typecheck & build OpenNext Cloudflare bundle
npm run typecheck
npx opennextjs-cloudflare build

# 3. Deploy to Cloudflare Workers
npx opennextjs-cloudflare deploy
```
---

<div align="center">

## Engineered by Mehedi IT Solution — Enterprise Cloud & Edge SaaS Studio

[![Mehedi IT Solution](https://img.shields.io/badge/Mehedi%20IT%20Solution-Enterprise%20Engineering-7C3AED?style=for-the-badge)](https://mehediit.com)
[![GitHub Portfolio](https://img.shields.io/badge/GitHub%20Portfolio-@mehedi--it-6D28D9?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mehedi-it)
[![Lead Architect](https://img.shields.io/badge/Lead%20Architect-@mdmehedisheikh-5B21B6?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mdmehedisheikh)

**Looking to deploy this solution for your organization or build a custom enterprise platform?**  
We deliver production-grade Cloud SaaS, Next.js / React edge applications, and custom ERP/CRM systems tailored to your business workflow.

[![Call Now](https://img.shields.io/badge/Call-%2B8801788326333-7C3AED?style=flat-square&logo=phone&logoColor=white)](tel:+8801788326333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-%2B8801788326333-6D28D9?style=flat-square&logo=whatsapp&logoColor=white)](https://wa.me/8801788326333)
[![Email Sales](https://img.shields.io/badge/Email-sales%40mehediit.com-7C3AED?style=flat-square&logo=gmail&logoColor=white)](mailto:sales@mehediit.com)
[![Visit Website](https://img.shields.io/badge/Website-mehediit.com-5B21B6?style=flat-square&logo=google-chrome&logoColor=white)](https://mehediit.com)

| Direct Contact Channel | Details |
| :--- | :--- |
| **Call / Hotline** | [`+8801788326333`](tel:+8801788326333) |
| **WhatsApp** | [`+8801788326333`](https://wa.me/8801788326333) |
| **Sales & Business Email** | [`sales@mehediit.com`](mailto:sales@mehediit.com) |
| **Official Website** | [`https://mehediit.com`](https://mehediit.com) |
| **GitHub Portfolio** | [`github.com/mehedi-it`](https://github.com/mehedi-it) · Lead Architect: [`@mdmehedisheikh`](https://github.com/mdmehedisheikh) |

</div>
