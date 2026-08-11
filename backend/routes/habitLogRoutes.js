import express from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { createHabitLog, updateHabitLog, getAllMyHabitLogs, getHabitLogsByHabitId } from '../service/habitLogService.js';

const router = express.Router();

router.post('/create/:id', authenticate, createHabitLog);
router.patch('/:id', authenticate, updateHabitLog);
router.get('/myAll', authenticate, getAllMyHabitLogs);
router.get('/habit/:id', authenticate, getHabitLogsByHabitId);

export default router;