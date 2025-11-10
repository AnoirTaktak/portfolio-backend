// src/models/Experience.js (VERSION CORRIGÉE)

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
    { _id: false } // Pour ne pas créer d'ID interne pour cet objet
);
// ------------------------------------------------------------------------

export interface IExperience extends Document {
  role: ILocalizedText; 
  company: string;
  location?: string;
  start: string;
  end?: string;
  bullets: ILocalizedText[]; // Tableau d'objets de traduction
  tech?: string[];
  proofLink?: string;
}

const ExperienceSchema = new Schema<IExperience>(
  {
    // 🔑 CORRECTION 1 : Utilisation de LocalizedTextSchema pour 'role'
    role: { type: LocalizedTextSchema, required: true }, 

    company: { type: String, required: true },
    location: String,
    start: { type: String, required: true },
    end: String,
    
    // 🔑 CORRECTION 2 : Utilisation de [LocalizedTextSchema] pour le tableau de bullets
    bullets: { 
        type: [LocalizedTextSchema], // Chaque élément du tableau est un LocalizedText
        required: true 
    },
    
    tech: [String],
    proofLink:  { type: String } ,
  },
  { timestamps: true }
);

export default mongoose.model<IExperience>("Experience", ExperienceSchema);