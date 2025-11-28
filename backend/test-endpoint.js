import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

dotenv.config();

const token = jwt.sign({
  id: 3,
  email: 'admin@viti.edu.ua',
  role: 'admin',
  position: 'ПЧІ'
}, process.env.JWT_SECRET);

console.log('🔐 Testing endpoint with valid admin token\n');

const test = async () => {
  try {
    // Test 1: Get all templates
    const templatesRes = await fetch('http://localhost:5000/api/reports/templates/all', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const templatesData = await templatesRes.json();
    console.log('✅ /api/reports/templates/all:', templatesRes.status);
    console.log('   Templates count:', templatesData.count);
    console.log('   Data:', templatesData.data);
    
    // Test 2: Get all reports
    const reportsRes = await fetch('http://localhost:5000/api/reports/all', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const reportsData = await reportsRes.json();
    console.log('\n✅ /api/reports/all:', reportsRes.status);
    console.log('   Reports count:', reportsData.count);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
};

test();
