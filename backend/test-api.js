import axios from 'axios';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const adminToken = jwt.sign({
  id: 3,
  email: 'admin@viti.edu.ua',
  role: 'admin',
  position: 'ПЧІ'
}, process.env.JWT_SECRET);

const testAPI = async () => {
  try {
    console.log('🔐 Токен:', adminToken.slice(0, 50) + '...\n');

    // Тестуємо getAllReports
    console.log('📡 Відправляю запит до /api/reports/all');
    const res = await axios.get('http://localhost:5000/api/reports/all', {
      headers: {
        'Authorization': `Bearer ${adminToken}`
      }
    });

    console.log('✅ Відповідь від /api/reports/all:');
    console.log(`Статус: ${res.data.success}`);
    console.log(`Кількість: ${res.data.count}`);
    if (res.data.count > 0) {
      console.log('Перший звіт:', JSON.stringify(res.data.data[0], null, 2));
    } else {
      console.log('Массив звітів пуста!');
    }
  } catch (error) {
    console.error('❌ Помилка:', error.response?.data || error.message);
  }
  process.exit(0);
};

testAPI();
