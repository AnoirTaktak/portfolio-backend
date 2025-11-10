// src/models/About.js (VERSION CORRIGÉE)

import mongoose, { Schema, Document } from "mongoose";

// --- Définition de la structure de LocalizedText (à importer/définir) ---
// Note: Idéalement, cette structure et le schéma Mongoose devraient être dans un fichier séparé
// (ex: src/models/LocalizedText.js) et importés dans tous les modèles.
interface ILocalizedText {
  fr: string;
  en: string;
  de?: string;
  tr?: string;
}

const LocalizedTextSchema = new Schema<ILocalizedText>(
    {
        fr: { type: String, required: true },
        en: { type: String, required: true },
        de: String,
        tr: String,
    },
    { _id: false } 
);
// ------------------------------------------------------------------------

export interface IAbout extends Document {
  description: ILocalizedText;
  role: ILocalizedText; 
  location: ILocalizedText;
  photo?: string; 
  email: string;
}

const AboutSchema = new Schema<IAbout>(
  {
    // 🔑 CORRECTION APPLIQUÉE : Utilisation de LocalizedTextSchema pour les champs multilingues
    description: { type: LocalizedTextSchema, required: true },
    role: { type: LocalizedTextSchema, required: true },
    location: { type: LocalizedTextSchema, required: true },
    
    photo: { type: String },
    email: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<IAbout>("About", AboutSchema);