import { Router } from 'express';
import {
  getMovements,
  getMovementById,
  getMovementsByClass,
} from '../controllers/movement.controller.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Movements
 *   description: Data gerakan/exercise beserta class afinity dan gamifikasi XP
 */

/**
 * @swagger
 * /api/movements:
 *   get:
 *     summary: Ambil semua gerakan (dengan filter opsional)
 *     description: |
 *       Mengembalikan daftar seluruh 22 gerakan yang tersedia.
 *       Mendukung filter via query string:
 *       - `class` → filter berdasarkan class affinity hero
 *       - `muscle` → filter berdasarkan primary muscle group
 *       - `difficulty` → filter berdasarkan tingkat kesulitan
 *     tags: [Movements]
 *     parameters:
 *       - in: query
 *         name: class
 *         schema:
 *           type: string
 *           enum: [Warrior, Rogue, Mage]
 *         description: Filter gerakan berdasarkan class affinity hero
 *         example: Warrior
 *       - in: query
 *         name: muscle
 *         schema:
 *           type: string
 *         description: Filter berdasarkan otot utama (primary muscle)
 *         example: Chest
 *       - in: query
 *         name: difficulty
 *         schema:
 *           type: string
 *           enum: [Beginner, Intermediate, Advanced]
 *         description: Filter berdasarkan tingkat kesulitan
 *         example: Intermediate
 *     responses:
 *       200:
 *         description: Daftar gerakan berhasil diambil
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 count:
 *                   type: integer
 *                   example: 22
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Movement'
 *             example:
 *               success: true
 *               count: 2
 *               data:
 *                 - movementId: MOV-CHST-001
 *                   name: Barbell Bench Press
 *                   primaryMuscle: Chest
 *                   secondaryMuscle: [Triceps, Front Deltoid]
 *                   equipment: [Barbell, Bench]
 *                   difficulty: Intermediate
 *                   classAffinity: [Warrior]
 *                   baseXp: 50
 *                   staminaCost: 10
 *       500:
 *         description: Server error
 */
router.get('/', getMovements);

/**
 * @swagger
 * /api/movements/by-class/{heroClass}:
 *   get:
 *     summary: Ambil gerakan berdasarkan class hero (dikelompokkan per muscle group)
 *     description: |
 *       Mengembalikan semua gerakan yang cocok untuk class hero tertentu,
 *       sudah **dikelompokkan berdasarkan muscle group** (Chest, Lats, Quadriceps, dll).
 *       Endpoint ini ideal untuk mengisi dropdown di UI berdasarkan class yang dipilih hero.
 *     tags: [Movements]
 *     parameters:
 *       - in: path
 *         name: heroClass
 *         required: true
 *         schema:
 *           type: string
 *           enum: [Warrior, Rogue, Mage]
 *         description: Kelas hero
 *         example: Warrior
 *     responses:
 *       200:
 *         description: Gerakan berhasil diambil dan dikelompokkan
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 heroClass:
 *                   type: string
 *                 count:
 *                   type: integer
 *                 grouped:
 *                   type: object
 *                   description: Gerakan dikelompokkan per muscle group
 *                   additionalProperties:
 *                     type: array
 *                     items:
 *                       $ref: '#/components/schemas/Movement'
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Movement'
 *             example:
 *               success: true
 *               heroClass: Warrior
 *               count: 11
 *               grouped:
 *                 Chest:
 *                   - movementId: MOV-CHST-001
 *                     name: Barbell Bench Press
 *                     baseXp: 50
 *                 Lats:
 *                   - movementId: MOV-BACK-001
 *                     name: Pull Up
 *                     baseXp: 60
 *       400:
 *         description: Class tidak valid
 *       500:
 *         description: Server error
 */
router.get('/by-class/:heroClass', getMovementsByClass);

/**
 * @swagger
 * /api/movements/{movementId}:
 *   get:
 *     summary: Ambil detail satu gerakan
 *     tags: [Movements]
 *     parameters:
 *       - in: path
 *         name: movementId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID unik gerakan (format MOV-XXXX-NNN)
 *         example: MOV-CHST-001
 *     responses:
 *       200:
 *         description: Detail gerakan berhasil diambil
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Movement'
 *       404:
 *         description: Gerakan tidak ditemukan
 *       500:
 *         description: Server error
 */
router.get('/:movementId', getMovementById);

export default router;
