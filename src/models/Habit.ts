import mongoose, { Document, Schema } from 'mongoose';

export interface IHabit extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  frequency: 'daily' | 'weekly';
  tags?: string[];
  reminderTime?: string;
  createdAt: Date;
  updatedAt: Date;
}

const habitSchema = new Schema<IHabit>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  frequency: {
    type: String,
    enum: ['daily', 'weekly'],
    default: 'daily'
  },
  tags: [{
    type: String,
    trim: true
  }],
  reminderTime: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Compound index for user queries
habitSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.model<IHabit>('Habit', habitSchema);
