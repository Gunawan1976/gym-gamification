import { Router } from 'express';
import { register, login, getMe } from '../controllers/auth.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Daftarkan hero baru
 *     description: |
 *       Membuat akun user baru beserta data karakter hero-nya.
 *       Password akan di-hash menggunakan bcrypt sebelum disimpan ke database.
 *       Mengembalikan JWT token yang bisa langsung digunakan untuk request selanjutnya.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterRequest'
 *           examples:
 *             Warrior:
 *               summary: Register sebagai Warrior
 *               value:
 *                 email: warrior@gainzgard.com
 *                 password: secret123
 *                 heroName: ConanTheLifter
 *                 heroClass: Warrior
 *             Rogue:
 *               summary: Register sebagai Rogue
 *               value:
 *                 email: rogue@gainzgard.com
 *                 password: secret123
 *                 heroName: ShadowSprint
 *                 heroClass: Rogue
 *             Mage:
 *               summary: Register sebagai Mage
 *               value:
 *                 email: mage@gainzgard.com
 *                 password: secret123
 *                 heroName: YogaMaster
 *                 heroClass: Mage
 *     responses:
 *       201:
 *         description: Hero berhasil didaftarkan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthResponse'
 *             example:
 *               success: true
 *               message: Hero berhasil didaftarkan!
 *               token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *               user:
 *                 id: cmq2jzcjk0000lgwe6dkrsq0o
 *                 email: warrior@gainzgard.com
 *                 hero:
 *                   id: cmq2jzcjk0001lgweodctk6qe
 *                   name: ConanTheLifter
 *                   class: Warrior
 *                   level: 1
 *                   xp: 0
 *                   maxXp: 100
 *                   hp: 100
 *                   maxHp: 100
 *                   strength: 15
 *                   agility: 8
 *                   intelligence: 7
 *       400:
 *         description: Input tidak valid (field kosong, format email salah, password terlalu pendek)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               success: false
 *               message: Password minimal 6 karakter.
 *       409:
 *         description: Email sudah terdaftar
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               success: false
 *               message: Email sudah terdaftar. Silakan login.
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/register', register);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login hero
 *     description: |
 *       Autentikasi hero dengan email dan password.
 *       Mengembalikan JWT token (berlaku 7 hari) beserta data karakter hero.
 *
 *       **Gunakan token ini untuk mengakses endpoint yang butuh auth:**
 *       Klik tombol **Authorize 🔒** di atas dan masukkan `Bearer <token>`
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *           example:
 *             email: warrior@gainzgard.com
 *             password: secret123
 *     responses:
 *       200:
 *         description: Login berhasil
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthResponse'
 *             example:
 *               success: true
 *               message: Login berhasil!
 *               token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *               user:
 *                 id: cmq2jzcjk0000lgwe6dkrsq0o
 *                 email: warrior@gainzgard.com
 *                 hero:
 *                   name: ConanTheLifter
 *                   class: Warrior
 *                   level: 1
 *                   xp: 0
 *       400:
 *         description: Email atau password tidak diisi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               success: false
 *               message: Email dan password wajib diisi.
 *       401:
 *         description: Email atau password salah
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               success: false
 *               message: Email atau password salah.
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/login', login);

/**
 * @swagger
 * /api/auth/me:
 *   get:
 *     summary: Ambil profil hero yang sedang login
 *     description: |
 *       Mengembalikan data lengkap user dan hero berdasarkan JWT token.
 *       **Endpoint ini membutuhkan autentikasi.**
 *
 *       Cara mendapatkan token:
 *       1. Lakukan POST /api/auth/login
 *       2. Copy nilai `token` dari response
 *       3. Klik **Authorize 🔒** → masukkan `Bearer <token>`
 *     tags: [Auth]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Data profil hero berhasil diambil
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 user:
 *                   $ref: '#/components/schemas/UserData'
 *             example:
 *               success: true
 *               user:
 *                 id: cmq2jzcjk0000lgwe6dkrsq0o
 *                 email: warrior@gainzgard.com
 *                 hero:
 *                   name: ConanTheLifter
 *                   class: Warrior
 *                   level: 3
 *                   xp: 250
 *                   maxXp: 300
 *                   strength: 21
 *                   agility: 10
 *                   intelligence: 9
 *       401:
 *         description: Token tidak ada, tidak valid, atau sudah kadaluarsa
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               noToken:
 *                 summary: Tidak ada token
 *                 value:
 *                   success: false
 *                   message: Akses ditolak. Token tidak ditemukan.
 *               expiredToken:
 *                 summary: Token kadaluarsa
 *                 value:
 *                   success: false
 *                   message: Token sudah kadaluarsa. Silakan login ulang.
 *       404:
 *         description: User tidak ditemukan di database
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/me', authenticate, getMe);

export default router;
