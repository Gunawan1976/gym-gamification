import { Router } from 'express';
import { getLeaderboard, getMyRank } from '../controllers/leaderboard.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Leaderboard
 *   description: Ranking antar semua hero berdasarkan level dan XP
 */

/**
 * @swagger
 * /api/leaderboard:
 *   get:
 *     summary: Ambil ranking semua hero
 *     description: |
 *       Mengembalikan daftar semua hero yang diranking berdasarkan:
 *       1. **Level** (tertinggi = rank 1)
 *       2. **XP** (sebagai tiebreaker jika level sama)
 *
 *       Endpoint ini **tidak membutuhkan autentikasi** (bisa dilihat publik).
 *     tags: [Leaderboard]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 50
 *           maximum: 100
 *         description: Jumlah maksimal hero yang dikembalikan (max 100)
 *     responses:
 *       200:
 *         description: Leaderboard berhasil diambil
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 total:
 *                   type: integer
 *                   example: 3
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       rank:
 *                         type: integer
 *                         example: 1
 *                       heroName:
 *                         type: string
 *                         example: ConanTheLifter
 *                       heroClass:
 *                         type: string
 *                         example: Warrior
 *                       level:
 *                         type: integer
 *                         example: 5
 *                       xp:
 *                         type: integer
 *                         example: 450
 *                       maxXp:
 *                         type: integer
 *                         example: 500
 *                       strength:
 *                         type: integer
 *                       agility:
 *                         type: integer
 *                       intelligence:
 *                         type: integer
 *                       memberSince:
 *                         type: string
 *                         format: date-time
 *       500:
 *         description: Server error
 */
router.get('/', getLeaderboard);

/**
 * @swagger
 * /api/leaderboard/me:
 *   get:
 *     summary: Ambil posisi rank hero yang sedang login
 *     description: |
 *       Mengembalikan posisi rank hero milik user yang sedang login
 *       beserta total jumlah hero yang terdaftar.
 *       **Membutuhkan autentikasi.**
 *     tags: [Leaderboard]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Rank berhasil diambil
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 rank:
 *                   type: integer
 *                   example: 4
 *                   description: Posisi rank hero (1 = terbaik)
 *                 total:
 *                   type: integer
 *                   example: 12
 *                   description: Total seluruh hero yang terdaftar
 *       401:
 *         description: Token tidak valid
 *       404:
 *         description: Hero tidak ditemukan
 *       500:
 *         description: Server error
 */
router.get('/me', authenticate, getMyRank);

export default router;
