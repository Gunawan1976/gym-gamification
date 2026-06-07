import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import authRoutes from './routes/auth.routes.js';
import movementRoutes from './routes/movement.routes.js';
import leaderboardRoutes from './routes/leaderboard.routes.js';
import heroRoutes from './routes/hero.routes.js';
import swaggerSpec from './config/swagger.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware Global ────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? process.env.FRONTEND_URL
    : ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3001'],
  credentials: true
}));
app.use(express.json());

// ─── Swagger UI ───────────────────────────────────────────────────────────────
const swaggerUiOptions = {
  customSiteTitle: '🏋️ Gym RPG API Docs',
  customCss: `
    .swagger-ui .topbar { background-color: #1a1a2e; }
    .swagger-ui .topbar-wrapper img { content: url(''); }
    .swagger-ui .topbar-wrapper::before {
      content: '🏋️ PIXEL GYM RPG — API DOCS';
      color: #f0c040;
      font-family: monospace;
      font-size: 18px;
      font-weight: bold;
      letter-spacing: 2px;
    }
    .swagger-ui .info .title { color: #f0c040; }
  `,
  swaggerOptions: {
    persistAuthorization: true,  // Token tidak hilang saat refresh halaman
    displayRequestDuration: true,
    filter: true,
  },
};

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));

// Endpoint untuk download raw JSON spec (berguna untuk Postman, Insomnia, dll)
app.get('/api-docs.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpec);
});

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    message: 'Gym Gamification API is running 🏋️',
    status: 'ok',
    docs: `http://localhost:${PORT}/api-docs`,
  });
});

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/movements', movementRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/hero', heroRoutes);

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.path} tidak ditemukan.` });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use((err, req, res, _next) => {
  console.error('[Unhandled Error]', err);
  res.status(500).json({ success: false, message: 'Internal server error.' });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Server    : http://localhost:${PORT}`);
  console.log(`📖 Swagger   : http://localhost:${PORT}/api-docs`);
  console.log(`📦 Environment: ${process.env.NODE_ENV}`);
});
