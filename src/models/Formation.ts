import mongoose, { Schema, Document } from "mongoose";

export interface IFormation extends Document {
  titre: string;
  lieu: string;
  annee: string;
  lienDiplome?: string;
  lienReleve?: string;
}

const FormationSchema = new Schema<IFormation>(
  {
    titre: { type: String, required: true },
    lieu: { type: String, required: true },
    annee: { type: String, required: true },
    lienDiplome: { type: String },
    lienReleve: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IFormation>("Formation", FormationSchema);
