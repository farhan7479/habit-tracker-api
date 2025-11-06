import { Response } from 'express';
import dayjs from 'dayjs';
import { AuthRequest } from '../middleware/auth';
import Habit from '../models/Habit';
import TrackingLog from '../models/TrackingLog';

export const trackHabit = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const today = dayjs().format('YYYY-MM-DD');


    const habit = await Habit.findOne({ _id: id, userId: req.userId });
    if (!habit) {
      return res.status(404).json({ error: 'Habit not found' });
    }


    const existingLog = await TrackingLog.findOne({
      habitId: id,
      date: today
    });

    if (existingLog) {
      return res.status(400).json({ error: 'Habit already tracked for today' });
    }


    const trackingLog = new TrackingLog({
      habitId: id,
      userId: req.userId,
      date: today
    });

    await trackingLog.save();

    res.status(201).json({
      message: 'Habit tracked successfully',
      trackingLog
    });
  } catch (error: any) {
    console.error('Track habit error:', error);
    res.status(500).json({ error: 'Failed to track habit' });
  }
};

export const getHabitHistory = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;


    const habit = await Habit.findOne({ _id: id, userId: req.userId });
    if (!habit) {
      return res.status(404).json({ error: 'Habit not found' });
    }

    // Get last 7 days
    const sevenDaysAgo = dayjs().subtract(6, 'day').format('YYYY-MM-DD');
    const today = dayjs().format('YYYY-MM-DD');

    const logs = await TrackingLog.find({
      habitId: id,
      date: { $gte: sevenDaysAgo, $lte: today }
    }).sort({ date: -1 });


    const streak = await calculateStreak(id);

    res.json({
      habit: {
        id: habit._id,
        title: habit.title,
        frequency: habit.frequency
      },
      history: logs,
      streak
    });
  } catch (error: any) {
    console.error('Get history error:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
};

async function calculateStreak(habitId: string): Promise<number> {
  const today = dayjs();
  let streak = 0;
  let currentDate = today;

  while (true) {
    const dateStr = currentDate.format('YYYY-MM-DD');
    const log = await TrackingLog.findOne({
      habitId,
      date: dateStr
    });

    if (log) {
      streak++;
      currentDate = currentDate.subtract(1, 'day');
    } else {
      break;
    }
  }

  return streak;
}
