import express from 'express';
import reportRoutes from './src/routes/report_routes.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

// Mount routes with the actual routes
app.use('/api/reports', reportRoutes);

console.log('Test server set up. Routes are mounted at /api/reports');
console.log('Available routes:');
reportRoutes.stack.forEach((layer, index) => {
  if (layer.route) {
    console.log(`  ${index}: ${layer.route.path}`);
  } else if (layer.name !== 'router') {
    console.log(`  ${index}: middleware - ${layer.name}`);
  }
});

app.listen(5001, () => {
  console.log('Test server running on http://localhost:5001');
});
