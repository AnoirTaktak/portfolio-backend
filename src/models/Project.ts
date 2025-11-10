import mongoose, { Schema, Document } from "mongoose";

// Structure de traduction standard (réutilisée ou définie ici)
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


export interface IProject extends Document {
  // 💡 Changement de String à ILocalizedText
  title: ILocalizedText;
  description: ILocalizedText;
  technologies: string[];
  github?: string;
  demo?: string;
  image?: string;
}

const ProjectSchema = new Schema<IProject>(
  {
    // 💡 Utilisation du schema pour le multilingue
    title: { type: LocalizedTextSchema, required: true },
    description: { type: LocalizedTextSchema, required: true },
    technologies: { type: [String], required: true },
    github: { type: String },
    demo: { type: String },
    image: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IProject>("Project", ProjectSchema);