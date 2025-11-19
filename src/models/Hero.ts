// src/models/Hero.ts (VERSION CORRIGÉE)

import mongoose, { Schema, Document } from "mongoose";

// --- Définition de la structure de LocalizedText (à importer/définir) ---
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

export interface IHero extends Document {
  // Utilisez la référence d'interface pour les champs
  title: ILocalizedText;
  subtitle: ILocalizedText;
  description: ILocalizedText;
  cvLink?: ILocalizedText;
}

const HeroSchema = new Schema<IHero>(
  {
    // 🔑 CORRECTION APPLIQUÉE : Utilisation de LocalizedTextSchema
    title: { type: LocalizedTextSchema, required: true },
    subtitle: { type: LocalizedTextSchema, required: true },
    description: { type: LocalizedTextSchema, required: true },
    
    cvLink: { type: LocalizedTextSchema, default: {} },
  },
  { timestamps: true }
);

export default mongoose.model<IHero>("Hero", HeroSchema);