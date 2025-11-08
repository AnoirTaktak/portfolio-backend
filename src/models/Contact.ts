import mongoose, { Schema, Document } from "mongoose";

export interface IContact extends Document {
  phone: string;
  email: string;
  adress: string;
}

const ContactSchema = new Schema<IContact>(
  {
    phone: { type: String, required: true },
    email: { type: String, required: true },
    adress: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<IContact>("Contact", ContactSchema);
