import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI non défini dans .env !");
    }

    await mongoose.connect(process.env.MONGO_URI);
    // Augmenter le temps de timeout de 10s à 30s (par exemple)
    
    console.log("✅ MongoDB connecté avec succès !");
  } catch (error) {
    console.error("❌ Erreur de connexion MongoDB :", error);
    process.exit(1);
  }
};

export default connectDB;
