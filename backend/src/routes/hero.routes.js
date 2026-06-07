import { Router } from 'express';
import { updateHeroStats } from '../controllers/hero.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Hero
 *   description: Manajemen data hero milik user yang sedang login
 */

/**
 * @swagger
 * /api/hero/stats:
 *   patch:
 *     summary: Update statistik hero (XP, Level, Stats)
 *     description: |
 *       Menyimpan statistik hero terkini ke database.
 *       Dipanggil otomatis oleh frontend setiap kali hero mendapat XP atau level up dari workout/quest.
 *       **Membutuhkan autentikasi.**
 *
 *       Semua field bersifat opsional — hanya field yang dikirim yang akan diupdate.
 *     tags: [Hero]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               level:
 *                 type: integer
 *                 example: 3
 *               xp:
 *                 type: integer
 *                 example: 150
 *               maxXp:
 *                 type: integer
 *                 example: 300
 *               hp:
 *                 type: integer
 *                 example: 130
 *               maxHp:
 *                 type: integer
 *                 example: 130
 *               strength:
 *                 type: integer
 *                 example: 19
 *               agility:
 *                 type: integer
 *                 example: 12
 *               intelligence:
 *                 type: integer
 *                 example: 12
 *           example:
 *             level: 3
 *             xp: 150
 *             maxXp: 300
 *             hp: 130
 *             maxHp: 130
 *             strength: 19
 *             agility: 12
 *             intelligence: 12
 *     responses:
 *       200:
 *         description: Hero stats berhasil diupdate
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Hero stats berhasil diupdate.
 *                 hero:
 *                   $ref: '#/components/schemas/HeroData'
 *       400:
 *         description: Tidak ada field yang diupdate
 *       401:
 *         description: Token tidak valid
 *       404:
 *         description: Hero tidak ditemukan
 *       500:
 *         description: Server error
 */
router.patch('/stats', authenticate, updateHeroStats);

export default router;
