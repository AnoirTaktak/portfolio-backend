// src/models/Comp.js ou src/models/Comp.ts (si vous utilisez TS)

import mongoose, { Schema, Document } from "mongoose";

// --- 1. Interface pour le texte localisé ---
interface ILocalizedText {
    fr: string;
    en: string;
    de?: string;
    tr?: string;
}

// --- 2. Définition du Sous-Schéma LocalizedText ---
const LocalizedTextSchema = new Schema<ILocalizedText>(
    {
        fr: { type: String, required: true },
        en: { type: String, required: true },
        de: { type: String, required: false }, // Ajouté required: false pour la clarté
        tr: { type: String, required: false }, // Ajouté required: false pour la clarté
    },
    { _id: false } // Crucial : indique que ce n'est pas un document de niveau supérieur
);

// --- 3. Type d'énumération pour le type de compétence ---
export type CompType = 'FRONTEND' | 'BACKEND' | 'DATABASE' | 'TOOLS' | 'OTHER';

// --- 4. Interface du Document Compétence ---
export interface IComp extends Document {
    name: ILocalizedText; 
    type: CompType; 
    icon: string; 
}

// --- 5. Définition du Schéma de Compétence ---
const CompSchema = new Schema<IComp>( 
    {
        // 🔑 CORRECTION CLÉ : Utiliser LocalizedTextSchema comme type pour le multilingue
        name: { 
            type: LocalizedTextSchema, 
            required: true 
        }, 
        type: { 
            type: String, 
            required: true, 
            enum: ['FRONTEND', 'BACKEND', 'DATABASE', 'TOOLS', 'OTHER'] 
        }, 
        icon: { 
            type: String 
        }, 
    },
    { timestamps: true }
);

export default mongoose.model<IComp>("Comp", CompSchema);