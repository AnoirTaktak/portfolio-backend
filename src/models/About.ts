// src/models/About.js
import mongoose from "mongoose";

const LocalizedTextSchema = new mongoose.Schema(
  {
    fr: { type: String, required: true },
    en: { type: String },
    de: { type: String },
    tr: { type: String },
  },
  { _id: false }
);

const AboutSchema = new mongoose.Schema(
  {
    description: { type: LocalizedTextSchema, required: true },
    imageUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("About", AboutSchema);
