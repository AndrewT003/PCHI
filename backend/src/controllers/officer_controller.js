import Officer from '../models/officer_model.js';

export const getAllOfficers = async (req, res) => {
  try {
    const officers = await Officer
      .find({})
      .select('-password')
      .sort({ _id: 1 })
      .lean();

    res.json({
      success: true,
      count: officers.length,
      data: officers
    });
  } catch (error) {
    console.error('Помилка в getAllOfficers:', error);
    res.status(500).json({
      success: false,
      message: 'Не вдалося отримати список юзерів'
    });
  }
};