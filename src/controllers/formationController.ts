import { Request, Response } from "express";
import Formation from "../models/Formation.js";

export const getAllFormations = async (_req: Request, res: Response) => {
  try {
    const formations = await Formation.find();
    res.json(formations);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la récupération des formations", error });
  }
};

export const createFormation = async (req: Request, res: Response) => {
  try {
    const formation = await Formation.create(req.body);
    res.status(201).json(formation);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la création", error });
  }
};

// ... (getAllFormations, createFormation restent inchangés)

export const updateFormation = async (req: Request, res: Response) => {
  try {
    const newFormData = req.body;
    // 1. Supprimer TOUTES les formations existantes
    await Formation.deleteMany({}); 

    // 🚨 CORRECTION : Nettoyer les anciens _id des objets entrants
    const cleanedData = newFormData.map((formation: any) => {
        const { _id, ...rest } = formation;
        return rest; 
    });

    // 2. Insérer le nouveau tableau COMPLET
    if (cleanedData.length > 0) {
        const result = await Formation.insertMany(cleanedData);
        return res.status(200).json(result);
    }
    return res.status(200).json([]);
  } catch (error) {
    console.error("Erreur lors du remplacement de la collection Formations :", error);
    res.status(500).json({ 
        message: "Échec de la sauvegarde complète des formations. (Vérifiez les données de validation)", 
        error 
    });
  }
};

// ... (deleteFormation reste inchangé)

export const deleteFormation = async (req: Request, res: Response) => {
  try {
    await Formation.findByIdAndDelete(req.params.id);
    res.json({ message: "Formation supprimée" });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression", error });
  }
};
