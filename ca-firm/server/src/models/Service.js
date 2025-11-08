import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    slug: { type: String, unique: true, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    faq: [
      {
        q: String,
        a: String
      }
    ],
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Service = mongoose.model('Service', serviceSchema);


