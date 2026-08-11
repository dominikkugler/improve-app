import express from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { createHabit, getAllMyHabits, getHabitById, updateHabit, archiveHabit, restoreHabit, getTodayHabits } from '../service/habitService.js';

const router = express.Router();

router.post('/create', authenticate, createHabit);
router.get('/all', authenticate, getAllMyHabits);
router.get('/today', authenticate, getTodayHabits)
router.get('/:id', authenticate, getHabitById);
router.patch('/:id', authenticate, updateHabit);
router.patch('/archive/:id', authenticate, archiveHabit);
router.patch('/restore/:id', authenticate, restoreHabit);

export default router;