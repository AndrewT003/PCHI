import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

dotenv.config();

const token = jwt.sign({
  id: 3,
  email: 'admin@viti.edu.ua',
  role: 'admin',
  position: 'ПЧІ'
}, process.env.JWT_SECRET);

console.log('🔐 Token:', token.substring(0, 20) + '...\n');

const test = async () => {
  try {
    const res = await fetch('http://localhost:5000/api/reports/templates/all', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    const text = await res.text();
    console.log('Status:', res.status);
    console.log('Content-Type:', res.headers.get('content-type'));
    console.log('Body:', text);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
};

test();
