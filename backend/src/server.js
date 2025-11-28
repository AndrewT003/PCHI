import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Імпортуємо роути
import officerRoutes from './routes/officer_routes.js';
import authRoutes from './routes/auth_routes.js';
import { protect } from './middlewares/auth_middleware.js';
import reportRoutes from './routes/report_routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'backend працює!',
    timestamp: new Date().toISOString()
  });
});

// Підключення до MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Підключено до MongoDB Atlas'))
  .catch(err => {
    console.error('Помилка підключення:', err.message);
    process.exit(1);
  });

// Роути
console.log('📍 Завантажуємо routes...');
app.use('/api/officers', officerRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);
console.log('✅ Routes завантажені успішно');

// Debug middleware
app.use((req, res, next) => {
  console.log(`🔍 Request: ${req.method} ${req.path}`);
  next();
});

// 404 для неіснуючих роутів
app.use((req, res, next) => {
  console.log(`❌ 404 for: ${req.method} ${req.path}`);
  res.status(404).json({ success: false, message: 'Роут не знайдено' });
});

// Глобальний обробник помилок
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Щось пішло не так!' });
});

app.listen(PORT, () => {
  const startTime = new Date().toISOString();
  console.log(`✨ Сервер запущено на http://localhost:${PORT}`);
  console.log(`📅 Start Time: ${startTime}`);
  console.log(`Офіцери → http://localhost:${PORT}/api/officers`);
});