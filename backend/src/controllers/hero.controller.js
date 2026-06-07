import prisma from '../lib/prisma.js';

/**
 * PATCH /api/hero/stats
 * Update level, xp, maxXp, hp, maxHp, strength, agility, intelligence hero milik user yang login.
 * Dipanggil oleh frontend setiap kali hero mendapat XP atau level up.
 */
export const updateHeroStats = async (req, res) => {
  try {
    const userId = req.userId;

    const {
      level,
      xp,
      maxXp,
      hp,
      maxHp,
      strength,
      agility,
      intelligence,
    } = req.body;

    // Validasi minimal: setidaknya satu field harus ada
    if (
      level === undefined &&
      xp === undefined &&
      maxXp === undefined &&
      hp === undefined &&
      maxHp === undefined &&
      strength === undefined &&
      agility === undefined &&
      intelligence === undefined
    ) {
      return res.status(400).json({ success: false, message: 'Tidak ada field yang diupdate.' });
    }

    // Cari hero berdasarkan userId
    const existingHero = await prisma.hero.findUnique({ where: { userId } });
    if (!existingHero) {
      return res.status(404).json({ success: false, message: 'Hero tidak ditemukan.' });
    }

    // Build update payload — hanya field yang dikirim
    const updateData = {};
    if (level !== undefined)        updateData.level = Number(level);
    if (xp !== undefined)           updateData.xp = Number(xp);
    if (maxXp !== undefined)        updateData.maxXp = Number(maxXp);
    if (hp !== undefined)           updateData.hp = Number(hp);
    if (maxHp !== undefined)        updateData.maxHp = Number(maxHp);
    if (strength !== undefined)     updateData.strength = Number(strength);
    if (agility !== undefined)      updateData.agility = Number(agility);
    if (intelligence !== undefined) updateData.intelligence = Number(intelligence);

    const updatedHero = await prisma.hero.update({
      where: { userId },
      data: updateData,
    });

    return res.status(200).json({
      success: true,
      message: 'Hero stats berhasil diupdate.',
      hero: {
        id: updatedHero.id,
        name: updatedHero.name,
        heroClass: updatedHero.heroClass,
        level: updatedHero.level,
        xp: updatedHero.xp,
        maxXp: updatedHero.maxXp,
        hp: updatedHero.hp,
        maxHp: updatedHero.maxHp,
        strength: updatedHero.strength,
        agility: updatedHero.agility,
        intelligence: updatedHero.intelligence,
      },
    });
  } catch (error) {
    console.error('[UpdateHeroStats Error]', error);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};
