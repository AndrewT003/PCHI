import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';

const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN
  });
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Введіть email та пароль'
      });
    }

    const db = mongoose.connection.db;
    const collection = db.collection('officer-collection');

    const user = await collection.findOne({ email });

    if (!user || user.password !== password) {
      return res.status(401).json({
        success: false,
        message: 'Невірний email або пароль'
      });
    }

    // Видаляємо пароль з відповіді
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      success: true,
      message: 'Успішний вхід',
      token: generateToken({
        id: user._id,
        email: user.email,
        role: user.role,
        position: user.position
      }),
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        position: user.position,
        fullName: user.fullName || null
      }
    });
  } catch (error) {
    console.error('Помилка логіну:', error);
    res.status(500).json({
      success: false,
      message: 'Помилка сервера'
    });
  }
};