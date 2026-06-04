# VastEngine 🚀

> A modern platform for scalable file management and future-ready engineering solutions.

**Live stack:** React 18 · Vite · Tailwind CSS · Framer Motion · Express.js · PostgreSQL

---

## Folder Structure

```
vastengine/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/       # Layout, Navbar, Footer
│   │   │   └── sections/     # Hero, Features, Architecture, Roadmap, About, Contact
│   │   ├── hooks/            # useFiles (data + state)
│   │   ├── lib/              # api.js (axios client)
│   │   └── pages/            # LandingPage, DashboardPage, UploadPage, EngineeringPage
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── backend/
    ├── src/
    │   ├── controllers/      # fileController.js
    │   ├── db/               # pool.js, migrate.js
    │   ├── middleware/        # errorHandler.js
    │   ├── routes/           # fileRoutes.js, systemRoutes.js
    │   ├── utils/            # multerConfig.js, storageAdapter.js
    │   └── index.js          # Express app entry
    ├── uploads/              # Local file storage (git-ignored)
    └── schema.sql            # Full PostgreSQL schema
```

---

## Local Setup

### Prerequisites
- Node.js 18+
- PostgreSQL (local or [Neon](https://neon.tech))
- npm or pnpm

---

### 1. Clone & Install

```bash
# Install frontend deps
cd frontend
npm install

# Install backend deps
cd ../backend
npm install
```

---

### 2. Configure Backend

```bash
cd backend
cp .env.example .env
```

Edit `.env`:
```
DATABASE_URL=postgresql://localhost/vastengine
PORT=3001
FRONTEND_URL=http://localhost:5173
```

For local PostgreSQL, create the database first:
```bash
createdb vastengine
```

---

### 3. Run Migrations

```bash
cd backend
npm run migrate
```

Or apply schema manually:
```bash
psql $DATABASE_URL -f schema.sql
```

---

### 4. Start Backend

```bash
cd backend
npm run dev
# → Running on http://localhost:3001
# → Health: http://localhost:3001/api/health
```

---

### 5. Configure & Start Frontend

```bash
cd frontend
```

Create `.env.local` (optional — proxy is pre-configured in vite.config.js):
```
VITE_API_URL=http://localhost:3001/api
```

```bash
npm run dev
# → http://localhost:5173
```

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | System health check |
| `POST` | `/api/files/upload` | Upload a file (multipart/form-data, field: `file`) |
| `GET` | `/api/files` | List files (query: `page`, `limit`) |
| `GET` | `/api/files/:id` | Get single file |
| `DELETE` | `/api/files/:id` | Delete file |
| `GET` | `/api/files/stats` | Aggregate stats for dashboard |
| `GET` | `/api/files/serve/:filename` | Serve uploaded file |

---

## Deployment

### Frontend → Vercel

```bash
cd frontend
npm run build
```

1. Push repo to GitHub
2. Import project at [vercel.com](https://vercel.com)
3. Set root directory: `frontend`
4. Build command: `npm run build`
5. Output dir: `dist`
6. Add env var: `VITE_API_URL=https://your-backend.onrender.com/api`

---

### Backend → Render

1. Create new **Web Service** at [render.com](https://render.com)
2. Connect your GitHub repo
3. Root directory: `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables:
   ```
   DATABASE_URL=<your-neon-url>
   NODE_ENV=production
   FRONTEND_URL=https://your-project.vercel.app
   PORT=3001
   ```

---

### Database → Neon PostgreSQL

1. Create account at [neon.tech](https://neon.tech) (free tier)
2. Create a new project → copy the connection string
3. Run migrations:
   ```bash
   DATABASE_URL="postgresql://..." npm run migrate
   ```
   Or paste the `schema.sql` contents into the Neon SQL editor.

---

## Roadmap

| Version | Feature | Status |
|---------|---------|--------|
| **v1** | Upload platform + portfolio site | ✅ Live |
| **v2** | Bull.js queue, Redis, S3 storage | 🔜 Planned |
| **v3** | Analytics dashboard | 📋 Planned |
| **v4** | CSV/JSON export service | 📋 Planned |
| **v5** | JWT auth + RBAC | 📋 Planned |
| **v6** | Enterprise reporting + SSO | 📋 Planned |

---

## Tech Stack

**Frontend:** React 18 · Vite 5 · Tailwind CSS · Framer Motion · React Router · Recharts · Axios  
**Backend:** Node.js · Express.js · Multer · Morgan · Helmet · express-rate-limit  
**Database:** PostgreSQL · pg (node-postgres)  
**Deploy:** Vercel (frontend) · Render (backend) · Neon (database)

---

Built with precision. Designed to grow.
