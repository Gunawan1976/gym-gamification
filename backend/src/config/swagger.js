import swaggerJSDoc from 'swagger-jsdoc';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const pkg = require('../../package.json');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: '🏋️ Gym Gamification RPG — API Docs',
      version: pkg.version,
      description: `
## Selamat datang di Gym Gamification API

API ini mengatur sistem autentikasi hero, manajemen karakter, dan
pencatatan workout untuk aplikasi Pixel Gym Quest.

### Cara menggunakan endpoint yang butuh Auth:
1. Lakukan **POST /api/auth/login** terlebih dahulu
2. Copy nilai \`token\` dari response
3. Klik tombol **Authorize 🔒** di atas
4. Masukkan: \`Bearer <token_kamu>\`
5. Semua endpoint yang membutuhkan auth akan otomatis menggunakan token tersebut
      `,
      contact: {
        name: 'Gym Gamification Dev',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: '🖥️ Local Development Server',
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Masukkan JWT token yang didapat dari endpoint /api/auth/login',
        },
      },
      schemas: {
        // ─── Request Schemas ─────────────────────────────────
        RegisterRequest: {
          type: 'object',
          required: ['email', 'password', 'heroName', 'heroClass'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'hero@gainzgard.com',
            },
            password: {
              type: 'string',
              minLength: 6,
              example: 'secret123',
            },
            heroName: {
              type: 'string',
              example: 'ConanTheLifter',
            },
            heroClass: {
              type: 'string',
              enum: ['Warrior', 'Rogue', 'Mage'],
              example: 'Warrior',
            },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'hero@gainzgard.com',
            },
            password: {
              type: 'string',
              example: 'secret123',
            },
          },
        },

        // ─── Response Schemas ─────────────────────────────────
        HeroData: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'cmq2jzcjk0001lgweodctk6qe' },
            name: { type: 'string', example: 'ConanTheLifter' },
            class: { type: 'string', enum: ['Warrior', 'Rogue', 'Mage'], example: 'Warrior' },
            level: { type: 'integer', example: 1 },
            xp: { type: 'integer', example: 0 },
            maxXp: { type: 'integer', example: 100 },
            hp: { type: 'integer', example: 100 },
            maxHp: { type: 'integer', example: 100 },
            strength: { type: 'integer', example: 15 },
            agility: { type: 'integer', example: 8 },
            intelligence: { type: 'integer', example: 7 },
          },
        },
        UserData: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'cmq2jzcjk0000lgwe6dkrsq0o' },
            email: { type: 'string', format: 'email', example: 'hero@gainzgard.com' },
            hero: { $ref: '#/components/schemas/HeroData' },
          },
        },
        AuthResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Login berhasil!' },
            token: {
              type: 'string',
              example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
            },
            user: { $ref: '#/components/schemas/UserData' },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Email atau password salah.' },
          },
        },
        Movement: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'cmq2jzcjk0002lgwe...' },
            movementId: { type: 'string', example: 'MOV-CHST-001' },
            name: { type: 'string', example: 'Barbell Bench Press' },
            primaryMuscle: { type: 'string', example: 'Chest' },
            secondaryMuscle: { type: 'array', items: { type: 'string' }, example: ['Triceps', 'Front Deltoid'] },
            equipment: { type: 'array', items: { type: 'string' }, example: ['Barbell', 'Bench'] },
            difficulty: { type: 'string', enum: ['Beginner', 'Intermediate', 'Advanced'], example: 'Intermediate' },
            classAffinity: { type: 'array', items: { type: 'string' }, example: ['Warrior'] },
            baseXp: { type: 'integer', example: 50 },
            staminaCost: { type: 'integer', example: 10 },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
      },
    },
    tags: [
      {
        name: 'Auth',
        description: 'Endpoint autentikasi hero (register, login, profil)',
      },
      {
        name: 'Movements',
        description: 'Data gerakan/exercise, filter by class, muscle, difficulty',
      },
    ],
  },
  // Lokasi file yang berisi JSDoc annotations @swagger
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
