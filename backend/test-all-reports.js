import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

dotenv.config();

const token = jwt.sign({
  id: 3,
  email: 'admin@viti.edu.ua',
  role: 'admin',
  position: 'ПЧІ'
}, process.env.JWT_SECRET);

console.log('Testing /api/reports/all endpoint...\n');

const makeRequest = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/reports/all', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('Response Status:', response.status);
    const data = await response.json();
    console.log('Response Data:');
    console.log(JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error:', error.message);
  }
};

makeRequest();
