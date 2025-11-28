import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const updateRoles = async () => {
  try {
    // Підключаємось до MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Підключено до MongoDB Atlas');

    const db = mongoose.connection.db;
    const collection = db.collection('officer-collection');

    // Оновлюємо всіх офіцерів, щоб мати хоча б базові ролі
    const result = await collection.updateMany(
      {},
      {
        $set: {
          role: 'officer' // Базова роль для всіх
        }
      }
    );

    console.log(`✓ Оновлено ${result.modifiedCount} офіцерів з базовою роллю`);

    // Встановлюємо ПЧІ як адміністратора
    const pchiResult = await collection.updateOne(
      { position: 'ПЧІ' },
      {
        $set: {
          role: 'admin',
          position: 'ПЧІ'
        }
      }
    );

    if (pchiResult.modifiedCount > 0) {
      console.log('✓ Офіцер з посадою ПЧІ отримав роль admin');
    } else {
      console.log('ℹ Офіцер з посадою ПЧІ не знайдено');
    }

    // Виводимо список всіх офіцерів з їх ролями
    console.log('\n📋 Список всіх офіцерів:');
    const officers = await collection.find({}).toArray();
    officers.forEach(officer => {
      console.log(`  • ID: ${officer._id} | Email: ${officer.email} | Посада: ${officer.position} | Роль: ${officer.role || 'не встановлена'}`);
    });

    await mongoose.disconnect();
    console.log('\n✓ Роль успішно оновлені');
    process.exit(0);
  } catch (error) {
    console.error('❌ Помилка:', error.message);
    process.exit(1);
  }
};

updateRoles();
