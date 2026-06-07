import prisma from '../lib/prisma.js';

/**
 * GET /api/movements
 * Ambil semua gerakan, dengan filter opsional: ?class=Warrior&muscle=Chest&difficulty=Beginner
 */
export const getMovements = async (req, res) => {
  try {
    const { class: heroClass, muscle, difficulty } = req.query;

    const where = {};

    // Filter by class affinity
    if (heroClass) {
      where.classAffinity = { has: heroClass };
    }

    // Filter by primary muscle
    if (muscle) {
      where.primaryMuscle = { contains: muscle, mode: 'insensitive' };
    }

    // Filter by difficulty
    if (difficulty) {
      where.difficulty = difficulty;
    }

    const movements = await prisma.movement.findMany({
      where,
      orderBy: [
        { primaryMuscle: 'asc' },
        { baseXp: 'asc' },
      ],
    });

    return res.status(200).json({
      success: true,
      count: movements.length,
      data: movements,
    });
  } catch (error) {
    console.error('[GetMovements Error]', error);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

/**
 * GET /api/movements/:movementId
 * Ambil detail satu gerakan berdasarkan movementId (e.g. MOV-CHST-001)
 */
export const getMovementById = async (req, res) => {
  try {
    const { movementId } = req.params;

    const movement = await prisma.movement.findUnique({
      where: { movementId },
    });

    if (!movement) {
      return res.status(404).json({
        success: false,
        message: `Gerakan dengan ID "${movementId}" tidak ditemukan.`,
      });
    }

    return res.status(200).json({ success: true, data: movement });
  } catch (error) {
    console.error('[GetMovementById Error]', error);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

/**
 * GET /api/movements/by-class/:heroClass
 * Shortcut: ambil semua gerakan yang cocok untuk class hero tertentu
 */
export const getMovementsByClass = async (req, res) => {
  try {
    const { heroClass } = req.params;
    const validClasses = ['Warrior', 'Rogue', 'Mage'];

    if (!validClasses.includes(heroClass)) {
      return res.status(400).json({
        success: false,
        message: `Class tidak valid. Pilih: ${validClasses.join(', ')}`,
      });
    }

    const movements = await prisma.movement.findMany({
      where: { classAffinity: { has: heroClass } },
      orderBy: [{ primaryMuscle: 'asc' }, { baseXp: 'asc' }],
    });

    // Kelompokkan berdasarkan primary muscle
    const grouped = movements.reduce((acc, mov) => {
      const key = mov.primaryMuscle;
      if (!acc[key]) acc[key] = [];
      acc[key].push(mov);
      return acc;
    }, {});

    return res.status(200).json({
      success: true,
      heroClass,
      count: movements.length,
      grouped,
      data: movements,
    });
  } catch (error) {
    console.error('[GetMovementsByClass Error]', error);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};
