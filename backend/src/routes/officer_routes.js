import express from 'express';
import { getAllOfficers } from '../controllers/officer_controller.js';

const router = express.Router();

router.get('/', getAllOfficers);

export default router;