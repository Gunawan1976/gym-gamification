# Gym Gamification App

Monorepo dengan struktur **Frontend** dan **Backend** terpisah.

## 📁 Struktur Folder

```
fe-gym-gamification/
├── frontend/          # React + Vite (TypeScript)
│   ├── src/
│   ├── public/
│   ├── index.html
│   └── package.json
│
├── backend/           # Node.js + Express
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── middlewares/
│   │   └── config/
│   ├── .env.example
│   └── package.json
│
└── README.md
```

## 🚀 Cara Menjalankan

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
