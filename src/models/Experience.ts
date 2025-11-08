import mongoose, { Schema, Document } from "mongoose";

export interface IExperience extends Document {
  role: string;
  company: string;
  location?: string;
  start: string;
  end?: string;
  bullets?: string[];
  tech?: string[];
  proofLink?: string;
}

const ExperienceSchema = new Schema<IExperience>(
  {
    role: { type: String, required: true },
    company: { type: String, required: true },
    location: String,
    start: { type: String, required: true },
    end: String,
    bullets: [String],
    tech: [String],
    proofLink:  { type: String } ,
  },
  { timestamps: true }
);

export default mongoose.model<IExperience>("Experience", ExperienceSchema);
