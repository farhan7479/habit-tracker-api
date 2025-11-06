import { Router } from 'express';
import {
  createHabit,
  getHabits,
  getHabitById,
  updateHabit,
  deleteHabit
} from '../controllers/habitController';
import { trackHabit, getHabitHistory } from '../controllers/trackingController';
import { authenticate } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Habit CRUD
router.post('/', createHabit);
router.get('/', getHabits);
router.get('/:id', getHabitById);
router.put('/:id', updateHabit);
router.delete('/:id', deleteHabit);

// Tracking
router.post('/:id/track', trackHabit);
router.get('/:id/history', getHabitHistory);

export default router;
