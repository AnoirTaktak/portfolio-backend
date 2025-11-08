import mongoose, { Schema, Document } from "mongoose";

export interface IProject extends Document {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
  image?: string;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    technologies: { type: [String], required: true },
    github: { type: String },
    demo: { type: String },
    image: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IProject>("Project", ProjectSchema);
