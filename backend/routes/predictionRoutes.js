import express from 'express';
import { predictStroke, getHistory } from '../controllers/predictionController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/predict', protect, predictStroke);
router.get('/history', protect, getHistory);

export default router;