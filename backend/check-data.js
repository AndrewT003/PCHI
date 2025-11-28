import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const check = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const db = mongoose.connection.db;

    console.log('📋 ШАБЛОНИ:');
    const templates = await db.collection('report-templates').find({}).toArray();
    templates.forEach(t => {
      console.log(`  ID: ${t._id} (тип: ${typeof t._id}) | Name: ${t.name}`);
    });

    console.log('\n📊 ЗВІТИ (перші 2):');
    const reports = await db.collection('reports').find({}).limit(2).toArray();
    reports.forEach(r => {
      console.log(`  templateId: ${r.templateId} (тип: ${typeof r.templateId})`);
    });

    await mongoose.disconnect();
  } catch (error) {
    console.error('❌ Помилка:', error.message);
  }
};

check();
