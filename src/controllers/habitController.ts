import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import Habit from '../models/Habit';
import TrackingLog from '../models/TrackingLog';

export const createHabit = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, frequency, tags, reminderTime } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const habit = new Habit({
      userId: req.userId,
      title,
      description,
      frequency: frequency || 'daily',
      tags,
      reminderTime
    });

    await habit.save();

    res.status(201).json({
      message: 'Habit created successfully',
      habit
    });
  } catch (error: any) {
    console.error('Create habit error:', error);
    res.status(500).json({ error: 'Failed to create habit' });
  }
};

export const getHabits = async (req: AuthRequest, res: Response) => {
  try {
    const { tag, page = '1', limit = '10' } = req.query;
    
    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;


    const query: any = { userId: req.userId };
    if (tag) {
      query.tags = tag;
    }

    const habits = await Habit.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Habit.countDocuments(query);

    res.json({
      habits,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error: any) {
    console.error('Get habits error:', error);
    res.status(500).json({ error: 'Failed to fetch habits' });
  }
};

export const getHabitById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const habit = await Habit.findOne({ _id: id, userId: req.userId });

    if (!habit) {
      return res.status(404).json({ error: 'Habit not found' });
    }

    res.json({ habit });
  } catch (error: any) {
    console.error('Get habit error:', error);
    res.status(500).json({ error: 'Failed to fetch habit' });
  }
};

export const updateHabit = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, frequency, tags, reminderTime } = req.body;

    const habit = await Habit.findOneAndUpdate(
      { _id: id, userId: req.userId },
      { title, description, frequency, tags, reminderTime },
      { new: true, runValidators: true }
    );

    if (!habit) {
      return res.status(404).json({ error: 'Habit not found' });
    }

    res.json({
      message: 'Habit updated successfully',
      habit
    });
  } catch (error: any) {
    console.error('Update habit error:', error);
    res.status(500).json({ error: 'Failed to update habit' });
  }
};

export const deleteHabit = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const habit = await Habit.findOneAndDelete({ _id: id, userId: req.userId });

    if (!habit) {
      return res.status(404).json({ error: 'Habit not found' });
    }

    await TrackingLog.deleteMany({ habitId: id });

    res.json({ message: 'Habit deleted successfully' });
  } catch (error: any) {
    console.error('Delete habit error:', error);
    res.status(500).json({ error: 'Failed to delete habit' });
  }
};
