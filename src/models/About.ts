import mongoose, { Schema, Document } from "mongoose";

export interface IAbout extends Document {
  description: string;
  imageUrl?: string;
}

const AboutSchema = new Schema<IAbout>(
  {
    description: { type: String, required: true },
    imageUrl: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IAbout>("About", AboutSchema);
