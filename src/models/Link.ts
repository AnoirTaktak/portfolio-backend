import mongoose, { Schema, Document } from "mongoose";

export interface ILink extends Document {
  name: string;
  url: string;
  icon?: string;
}

const LinkSchema = new Schema<ILink>(
  {
    name: { type: String, required: true },
    url: { type: String, required: true },
    icon: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<ILink>("Link", LinkSchema);
