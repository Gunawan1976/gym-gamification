import prisma from '../lib/prisma.js';

/**
 * GET /api/leaderboard
 * Ambil ranking semua hero, diurutkan by level desc → xp desc → workouts count desc
 * Query param: ?limit=50 (default 50)
 */
export const getLeaderboard = async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 50, 100);

    const heroes = await prisma.hero.findMany({
      take: limit,
      orderBy: [
        { level: 'desc' },
        { xp: 'desc' },
      ],
      select: {
        id: true,
        name: true,
        heroClass: true,
        level: true,
        xp: true,
        maxXp: true,
        strength: true,
        agility: true,
        intelligence: true,
        user: {
          select: {
            id: true,
            email: true,
            createdAt: true,
          },
        },
      },
    });

    // Tambahkan rank ke setiap hero
    const ranked = heroes.map((hero, idx) => ({
      rank: idx + 1,
      heroId: hero.id,
      heroName: hero.name,
      heroClass: hero.heroClass,
      level: hero.level,
      xp: hero.xp,
      maxXp: hero.maxXp,
      strength: hero.strength,
      agility: hero.agility,
      intelligence: hero.intelligence,
      userId: hero.user.id,
      memberSince: hero.user.createdAt,
    }));

    return res.status(200).json({
      success: true,
      total: ranked.length,
      data: ranked,
    });
  } catch (error) {
    console.error('[GetLeaderboard Error]', error);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

/**
 * GET /api/leaderboard/me
 * Ambil posisi rank hero milik user yang sedang login
 */
export const getMyRank = async (req, res) => {
  try {
    const userId = req.userId;

    // Cari hero milik user ini
    const myHero = await prisma.hero.findUnique({
      where: { userId },
      select: { level: true, xp: true },
    });

    if (!myHero) {
      return res.status(404).json({ success: false, message: 'Hero tidak ditemukan.' });
    }

    // Hitung berapa banyak hero yang lebih tinggi dari hero ini
    const higherCount = await prisma.hero.count({
      where: {
        OR: [
          { level: { gt: myHero.level } },
          {
            level: myHero.level,
            xp: { gt: myHero.xp },
          },
        ],
      },
    });

    const totalHeroes = await prisma.hero.count();
    const myRank = higherCount + 1;

    return res.status(200).json({
      success: true,
      rank: myRank,
      total: totalHeroes,
    });
  } catch (error) {
    console.error('[GetMyRank Error]', error);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};
