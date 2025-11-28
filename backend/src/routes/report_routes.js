import express from 'express';
import { protect } from '../middlewares/auth_middleware.js';
import {
  getMyTemplates,
  getAllTemplates,
  submitReport,
  getMyReports,
  getAllReports,
  getReportById
} from '../controllers/report_controller.js';

const router = express.Router();

router.use(protect);

// ВАЖЛИВО! Специфічні маршрути повинні йти ПЕРЕД маршрутами з параметрами (:id)
router.get('/templates/all', getAllTemplates);
router.get('/templates', getMyTemplates);
router.post('/submit', submitReport);
router.get('/my', getMyReports);
router.get('/all', getAllReports);
// Маршрут з параметром :id повинен бути ОСТАННІМ!
router.get('/:id', getReportById);
export default router;