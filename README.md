# CashLog 2026

Personal finance tracker for **INR** — track income, expenses, bills, budgets, goals, loans, and recurring payments with a modern React UI and a clean-architecture Node.js API.

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Redux-764ABC?style=for-the-badge&logo=redux&logoColor=white" alt="Redux" />
  <img src="https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white" alt="TanStack Query" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white" alt="Mongoose" />
  <img src="https://img.shields.io/badge/Inversify-FF6B6B?style=for-the-badge&logo=typescript&logoColor=white" alt="Inversify" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Zod-3E63DD?style=for-the-badge&logo=zod&logoColor=white" alt="Zod" />
  <img src="https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white" alt="React Hook Form" />
  <img src="https://img.shields.io/badge/Recharts-22C55E?style=for-the-badge&logo=chartdotjs&logoColor=white" alt="Recharts" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/bcrypt-00A4EF?style=for-the-badge&logo=security&logoColor=white" alt="bcrypt" />
</p>

---

## Features

- **Dashboard** — income vs expense charts, calendar, bill reminders, goals & loans widgets
- **Transactions** — income, expenses, filters, pagination
- **Categories, bills, budgets** — full CRUD with icons and period filters
- **Goals & loans** — savings tracker, loan payments, progress
- **Recurring** — toggle and manage recurring items
- **Reports & export** — monthly reports, PDF/Excel backup
- **Auth** — register, login, profile updates, account deletion (JWT)

---

## Tech stack

| Layer | Technologies |
|-------|----------------|
| **Frontend** | React 19, Vite, TypeScript, Tailwind CSS 4, Radix UI, Redux Toolkit, TanStack Query, React Router, Recharts, Zod, React Hook Form |
| **Backend** | Node.js, Express 5, TypeScript, MongoDB + Mongoose, Inversify DI, Zod, JWT, bcrypt |
| **DevOps** | Docker, GitHub Actions (backend CI/CD → GHCR) |

---

## Prerequisites

- **Node.js** 20+
- **MongoDB** — local (`mongodb://127.0.0.1:27017`) or [MongoDB Atlas](https://www.mongodb.com/atlas)

---

## Quick start

### Backend (terminal 1)

```bash
cd backend
cp .env.example .env   # set MONGODB_URI and JWT_SECRET
npm install
npm run dev
```

- API: `http://localhost:3000/api`
- Health: `GET /api/health`

### Frontend (terminal 2)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

- App: `http://localhost:5173`
- Vite proxies `/api` → backend

### First use

1. Open the app and **Sign up** (creates your user and seeds demo data).
2. Or **Log in** with an existing account.

Data is stored in MongoDB per user (JWT).

---

## Project structure

```
CashLog-2026/
├── backend/                 # Express API (clean architecture)
│   ├── src/domain/          # Entities, interfaces, errors
│   ├── src/application/     # DTOs, use cases, analytics
│   ├── src/infrastructure/  # MongoDB, repos, DI, services
│   └── src/presentation/    # Routes, controllers, middleware
├── frontend/                # React SPA
│   └── src/features/        # Feature modules (auth, dashboard, …)
└── .github/workflows/       # CI/CD
```

---

## Architecture

| Folder | Role |
|--------|------|
| `backend/src/domain` | Entities, repository interfaces, domain errors |
| `backend/src/application` | DTOs, use cases, `FinanceAnalyticsService` |
| `backend/src/infrastructure` | Mongoose models, mappers, repositories, Inversify |
| `backend/src/presentation` | Controllers, routes, middleware, `ApiResponse` |
| `frontend/src/features` | Page-level feature modules |
| `frontend/src/store` | Redux slices (auth, finance, UI) |
| `frontend/src/lib/api` | Axios client and API types |

See [`backend/README.md`](backend/README.md) for API and Docker details.

---

## Scripts

| Location | Command | Description |
|----------|---------|-------------|
| Backend | `npm run dev` | Dev server (tsx watch) |
| Backend | `npm run build` | Compile TypeScript |
| Backend | `npm run seed:try-user` | Seed demo user |
| Frontend | `npm run dev` | Vite dev server |
| Frontend | `npm run build` | Production build |

---

## License

ISC (see package manifests).
