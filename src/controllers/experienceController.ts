import { Request, Response } from "express";
import Experience from "../models/Experience.js";

export const getAllExperiences = async (_req: Request, res: Response) => {
  try {
    const experiences = await Experience.find().sort({ createdAt: -1 });
    res.json(experiences);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des expériences",
      error,
    });
  }
};

export const getExperience = async (req: Request, res: Response) => {
  try {
    const exp = await Experience.findById(req.params.id);
    if (!exp)
      return res.status(404).json({ message: "Expérience non trouvée" });
    res.json(exp);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération", error });
  }
};

export const createExperience = async (req: Request, res: Response) => {
  try {
    const exp = await Experience.create(req.body);
    res.status(201).json(exp);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la création", error });
  }
};

// ... (getAllExperiences, getExperience, createExperience restent inchangés)

export const updateExperience = async (req: Request, res: Response) => {
  try {
    const newExpData = req.body;
    // 1. Supprimer TOUTES les expériences existantes
    await Experience.deleteMany({}); 

    // 🚨 CORRECTION : Nettoyer les anciens _id des objets entrants
    const cleanedData = newExpData.map((exp: any) => {
        const { _id, ...rest } = exp;
        return rest; 
    });

    // 2. Insérer le nouveau tableau COMPLET
    if (cleanedData.length > 0) {
        const result = await Experience.insertMany(cleanedData);
        return res.status(200).json(result);
    }
    return res.status(200).json([]);
  } catch (error) {
    console.error("Erreur lors du remplacement de la collection Expériences :", error);
    res.status(500).json({ 
        message: "Échec de la sauvegarde complète des expériences. (Vérifiez les données de validation)", 
        error 
    });
  }
};

// ... (deleteExperience reste inchangé)

export const deleteExperience = async (req: Request, res: Response) => {
  try {
    const deleted = await Experience.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: "Expérience non trouvée" });
    res.json({ message: "Expérience supprimée" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la suppression", error });
  }
};
