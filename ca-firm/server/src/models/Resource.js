import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    fileName: { type: String, required: true },
    fileUrl: { type: String, required: true },
    sizeBytes: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const Resource = mongoose.model('Resource', resourceSchema);


