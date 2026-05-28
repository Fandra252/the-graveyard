import mongoose, { Schema, Document } from 'mongoose';

export interface IInsight extends Document {
  userId: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId;
  createdAt: Date;
}

const InsightSchema: Schema = new Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  },
  { timestamps: true }
);

// Prevent duplicate insights from same user on same project
InsightSchema.index({ userId: 1, projectId: 1 }, { unique: true });

export default mongoose.model<IInsight>('Insight', InsightSchema);
