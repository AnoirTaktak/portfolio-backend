import mongoose, { Schema, Document } from "mongoose";

export interface IHero extends Document {
  title: string;
  subtitle: string;
  description: string;
  cvLink: string;
}

const HeroSchema = new Schema<IHero>(
  {
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    description: { type: String, required: true },
    cvLink: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<IHero>("Hero", HeroSchema);
