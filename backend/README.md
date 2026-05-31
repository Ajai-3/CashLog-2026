# CashLog Backend

Clean architecture API with **Inversify DI**, **MongoDB** (lean queries), and **generic user-scoped repositories**.

## Layer layout

| Layer | Path | Notes |
|--------|------|--------|
| Domain | `src/domain/` | Entity classes, `types/*.const.ts`, repository/service interfaces |
| Application | `src/application/` | DTOs, use case interfaces + implementations, analytics |
| Infrastructure | `src/infrastructure/` | DB models (one file each), mappers, `*RepositoryImp`, `di/inversify.config.ts` |
| Presentation | `src/presentation/` | Controllers (interface-driven), routes, middleware |

## DI (composition root)

`src/infrastructure/di/inversify.config.ts` — typed bindings, e.g.:

```ts
container.bind<IRegisterUseCase>(TYPES.IRegisterUseCase).to(RegisterUseCase)
container.bind<IUserRepository>(TYPES.IUserRepository).to(UserRepositoryImp).inSingletonScope()
```

## Repositories

- `IUserScopedRepository<TEntity, TCreate>` — open contract for user-owned data
- `BaseUserScopedRepositoryImp` — shared create/find/delete with `.lean()`
- `TransactionRepositoryImp`, `CategoryRepositoryImp`, … — extend base; special cases override (sort, toggle, customId)

No in-memory cache layer.

## Environment

Copy `.env.example` to `.env` and set your **MongoDB Atlas** connection string:

```env
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/cashlog?retryWrites=true&w=majority
JWT_SECRET=<long-random-secret>
CORS_ORIGIN=https://your-frontend.example
```

There is no MongoDB service in Docker — the API connects to Atlas over the network.

## Run locally

```bash
npm install
cp .env.example .env   # fill MONGODB_URI and JWT_SECRET
npm run dev            # http://localhost:3000/api
```

## Docker (API only)

```bash
cp .env.example .env
# Set MONGODB_URI to Atlas before starting

docker build -t cashlog-backend .
docker run --env-file .env -p 3000:3000 cashlog-backend

# or
docker compose up --build
```

Health check: `GET /api/health`

## CI/CD

Workflow: [`.github/workflows/backend-ci-cd.yml`](../.github/workflows/backend-ci-cd.yml)

| Job | When | Action |
|-----|------|--------|
| **ci** | PR + push to `main` / `develop` | `npm ci`, `npm run build`, verify Docker build |
| **publish** | Push to `main` | Build and push image to `ghcr.io/<owner>/<repo>/cashlog-backend` |

Deploy the published image on your host (Railway, Render, ECS, etc.) and inject env vars: `MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGIN`, `PORT`.
