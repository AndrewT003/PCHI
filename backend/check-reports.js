import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const check = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const db = mongoose.connection.db;

    console.log('📊 ВСІ ЗВІТИ В БАЗІ:');
    const reports = await db.collection('reports').find({}).toArray();
    console.log(`Всього: ${reports.length} звітів\n`);

    reports.forEach((r, i) => {
      console.log(`${i + 1}. ID: ${r._id}`);
      console.log(`   Офіцер: ${r.officerEmail} (ID: ${r.officerId})`);
      console.log(`   Template: ${r.templateId}`);
      console.log(`   Статус: ${r.status}`);
      console.log(`   Дата: ${r.createdAt}`);
      console.log('');
    });

    await mongoose.disconnect();
  } catch (error) {
    console.error('❌ Помилка:', error.message);
  }
};

check();
