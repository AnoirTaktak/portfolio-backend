import { Request, Response } from "express";
import Comp from "../models/Competence.js";

export const getAllComps = async (_req: Request, res: Response) => {
  try {
    const Comps = await Comp.find();
    res.json(Comps);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la récupération des liens", error });
  }
};

export const createComp = async (req: Request, res: Response) => {
  try {
    const comp = await Comp.create(req.body);
    res.status(201).json(comp);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la création du lien", error });
  }
};

// ... (getAllComps, createComp restent inchangés)

export const updateComp = async (req: Request, res: Response) => {
  try {
    const newCompData = req.body;
    // 1. Supprimer TOUS les documents existants
    await Comp.deleteMany({}); 

    // 🚨 CORRECTION : Nettoyer les anciens _id des objets entrants
    const cleanedData = newCompData.map((comp: any) => {
        const { _id, ...rest } = comp;
        return rest; 
    });

    // 2. Insérer le nouveau tableau COMPLET
    if (cleanedData.length > 0) {
        const result = await Comp.insertMany(cleanedData);
        return res.status(200).json(result);
    }
    return res.status(200).json([]);
  } catch (error) {
    console.error("Erreur lors du remplacement de la collection Compétences :", error);
    res.status(500).json({ 
        message: "Échec de la sauvegarde complète des compétences. (Vérifiez les données de validation)", 
        error 
    });
  }
};

// ... (deleteComp reste inchangé)

export const deleteComp = async (req: Request, res: Response) => {
  try {
    await Comp.findByIdAndDelete(req.params.id);
    res.json({ message: "Lien supprimé" });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression du lien", error });
  }
};
