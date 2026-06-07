import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js';

/**
 * Menghasilkan statistik awal hero berdasarkan class yang dipilih.
 * @param {string} heroClass - 'Warrior' | 'Rogue' | 'Mage'
 */
const getInitialStats = (heroClass) => {
  const base = { hp: 100, maxHp: 100, level: 1, xp: 0, maxXp: 100 };
  switch (heroClass) {
    case 'Warrior':
      return { ...base, strength: 15, agility: 8, intelligence: 7 };
    case 'Rogue':
      return { ...base, strength: 8, agility: 16, intelligence: 8 };
    case 'Mage':
      return { ...base, strength: 6, agility: 9, intelligence: 17 };
    default:
      return { ...base, strength: 10, agility: 10, intelligence: 10 };
  }
};

/**
 * Membuat JWT token untuk user.
 * @param {string} userId
 */
const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

/**
 * POST /api/auth/register
 * Mendaftarkan user baru beserta data hero-nya.
 */
export const register = async (req, res) => {
  try {
    const { email, password, heroName, heroClass, difficulty } = req.body;

    // Validasi input
    if (!email || !password || !heroName || !heroClass || !difficulty) {
      return res.status(400).json({
        success: false,
        message: 'Email, password, heroName, heroClass, dan difficulty wajib diisi.'
      });
    }

    const validClasses = ['Warrior', 'Rogue', 'Mage'];
    if (!validClasses.includes(heroClass)) {
      return res.status(400).json({
        success: false,
        message: 'heroClass tidak valid. Pilih: Warrior, Rogue, atau Mage.'
      });
    }

    const validDifficulties = ['Easy', 'Normal', 'Hard'];
    if (!validDifficulties.includes(difficulty)) {
      return res.status(400).json({
        success: false,
        message: 'difficulty tidak valid. Pilih: Easy, Normal, atau Hard.'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password minimal 6 karakter.'
      });
    }

    // Cek apakah email sudah terdaftar
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email sudah terdaftar. Silakan login.'
      });
    }

    // Hash password
    // const hashedPassword = await bcrypt.hash(password, 12);

    // Buat user + hero dalam satu transaksi
    const stats = getInitialStats(heroClass);
    const user = await prisma.user.create({
      data: {
        email,
        password: password,
        hero: {
          create: {
            name: heroName,
            heroClass,
            difficulty,
            ...stats,
          }
        }
      },
      include: { hero: true }
    });

    const token = generateToken(user.id);

    return res.status(201).json({
      success: true,
      message: 'Hero berhasil didaftarkan!',
      token,
      user: {
        id: user.id,
        email: user.email,
        hero: {
          id: user.hero.id,
          name: user.hero.name,
          class: user.hero.heroClass,
          difficulty: user.hero.difficulty,
          level: user.hero.level,
          xp: user.hero.xp,
          maxXp: user.hero.maxXp,
          hp: user.hero.hp,
          maxHp: user.hero.maxHp,
          strength: user.hero.strength,
          agility: user.hero.agility,
          intelligence: user.hero.intelligence,
        }
      }
    });
  } catch (error) {
    console.error('[Register Error]', error);
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server. Coba lagi nanti.'
    });
  }
};

/**
 * POST /api/auth/login
 * Login user dengan email dan password, return JWT + data hero.
 */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email dan password wajib diisi.'
      });
    }

    // Cari user berdasarkan email (include hero)
    const user = await prisma.user.findUnique({
      where: { email },
      include: { hero: true }
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Email atau password salah.'
      });
    }

    // Verifikasi password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Email atau password salah.'
      });
    }

    const token = generateToken(user.id);

    return res.status(200).json({
      success: true,
      message: 'Login berhasil!',
      token,
      user: {
        id: user.id,
        email: user.email,
        hero: user.hero ? {
          id: user.hero.id,
          name: user.hero.name,
          class: user.hero.heroClass,
          difficulty: user.hero.difficulty,
          level: user.hero.level,
          xp: user.hero.xp,
          maxXp: user.hero.maxXp,
          hp: user.hero.hp,
          maxHp: user.hero.maxHp,
          strength: user.hero.strength,
          agility: user.hero.agility,
          intelligence: user.hero.intelligence,
        } : null
      }
    });
  } catch (error) {
    console.error('[Login Error]', error);
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server. Coba lagi nanti.'
    });
  }
};

/**
 * GET /api/auth/me
 * Mengembalikan data user yang sedang login (butuh token).
 */
export const getMe = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      include: { hero: true }
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User tidak ditemukan.' });
    }

    return res.status(200).json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        hero: user.hero ? {
          id: user.hero.id,
          name: user.hero.name,
          class: user.hero.heroClass,
          difficulty: user.hero.difficulty,
          level: user.hero.level,
          xp: user.hero.xp,
          maxXp: user.hero.maxXp,
          hp: user.hero.hp,
          maxHp: user.hero.maxHp,
          strength: user.hero.strength,
          agility: user.hero.agility,
          intelligence: user.hero.intelligence,
        } : null
      }
    });
  } catch (error) {
    console.error('[GetMe Error]', error);
    return res.status(500).json({ success: false, message: 'Terjadi kesalahan server.' });
  }
};
