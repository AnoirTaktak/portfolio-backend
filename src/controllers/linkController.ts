import { Request, Response } from "express";
import Link from "../models/Link.js";

export const getAllLinks = async (_req: Request, res: Response) => {
  try {
    const links = await Link.find();
    res.json(links);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la récupération des liens", error });
  }
};

export const createLink = async (req: Request, res: Response) => {
  try {
    const link = await Link.create(req.body);
    res.status(201).json(link);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la création du lien", error });
  }
};

// ... (getAllLinks, createLink restent inchangés)

export const updateLink = async (req: Request, res: Response) => {
  try {
    const newLinkData = req.body;
    // 1. Supprimer TOUS les liens existants
    await Link.deleteMany({}); 
    
    // 🚨 CORRECTION : Nettoyer les anciens _id des objets entrants
    const cleanedData = newLinkData.map((link: any) => {
        const { _id, ...rest } = link;
        return rest; 
    });

    // 2. Insérer le nouveau tableau COMPLET
    if (cleanedData.length > 0) {
        const result = await Link.insertMany(cleanedData);
        return res.status(200).json(result);
    }
    return res.status(200).json([]);
  } catch (error) {
    console.error("Erreur lors du remplacement de la collection Liens :", error);
    res.status(500).json({ 
        message: "Échec de la sauvegarde complète des liens. (Vérifiez les données de validation)", 
        error 
    });
  }
};

// ... (deleteLink reste inchangé)

export const deleteLink = async (req: Request, res: Response) => {
  try {
    await Link.findByIdAndDelete(req.params.id);
    res.json({ message: "Lien supprimé" });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression du lien", error });
  }
};
