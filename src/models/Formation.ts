import mongoose, { Schema, Document } from "mongoose";

// 💡 Structure de traduction standard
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


export interface IFormation extends Document {
  // 💡 Changement de String à ILocalizedText
  titre: ILocalizedText; 
  lieu: ILocalizedText;
  annee: string;
  lienDiplome?: string;
  lienReleve?: string;
}

const FormationSchema = new Schema<IFormation>(
  {
    // 💡 Utilisation du schema pour le multilingue
    titre: { type: LocalizedTextSchema, required: true }, 
    lieu: { type: LocalizedTextSchema, required: true }, 
    annee: { type: String, required: true },
    lienDiplome: { type: String },
    lienReleve: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IFormation>("Formation", FormationSchema);