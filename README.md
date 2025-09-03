# BarberPro API (MVP com dados fictícios)

## Rodar localmente
```bash
cd barberpro-api
npm install
npm run dev
```
A API roda em `http://localhost:5000` com rotas:
- `GET /api/metrics`
- `GET /api/schedule`
- `GET /api/customers`
- `GET /api/services`
- `GET /api/stock`
- `POST /api/customers/:id/points` body: `{ "points": 50 }`

## Deploy rápido (Vercel)
1) No Vercel, crie um novo projeto Node.js.
2) Configure:
   - **Build & Output**: sem build.
   - **Root Directory**: `barberpro-api`
   - **Start Command**: `node server.js`
3) Deploy.
