import mongoose, { Document, Schema } from 'mongoose';

export interface ITrackingLog extends Document {
  habitId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  completedAt: Date;
  date: string; // Format: YYYY-MM-DD for easy querying
}

const trackingLogSchema = new Schema<ITrackingLog>({
  habitId: {
    type: Schema.Types.ObjectId,
    ref: 'Habit',
    required: true,
    index: true
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  completedAt: {
    type: Date,
    default: Date.now
  },
  date: {
    type: String,
    required: true
  }
});

// Ensure only one entry per day per habit
trackingLogSchema.index({ habitId: 1, date: 1 }, { unique: true });
trackingLogSchema.index({ habitId: 1, date: -1 });

export default mongoose.model<ITrackingLog>('TrackingLog', trackingLogSchema);
