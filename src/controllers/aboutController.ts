import { Request, Response } from "express";
import About from "../models/About.js";

// Récupérer la section About (la plus récente)
export const getAbout = async (_req: Request, res: Response) => {
  try {
    // findOne().sort() est utilisé pour garantir que même s'il y a plusieurs entrées, nous prenons la plus récente.
    const about = await About.findOne().sort({ createdAt: -1 });
    
    if (!about) {
        // Au lieu de 404, renvoyons une entrée vide pour simplifier le frontend (style Hero)
        return res.json({}); 
    }
    res.json(about);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur lors de la récupération de About", error });
  }
};

// Créer une nouvelle section About
export const createAbout = async (req: Request, res: Response) => {
  try {
    // Le corps de la requête doit maintenant contenir l'objet de description multilingue
    const about = await About.create(req.body);
    res.status(201).json(about);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la création de la section About", error });
  }
};

// Mettre à jour la section About (nous allons utiliser findOneAndUpdate pour ne pas avoir besoin de l'ID en paramètre, comme dans Hero)
export const updateAbout = async (req: Request, res: Response) => {
  try {
    // Trouve le dernier document et le met à jour
    const about = await About.findOneAndUpdate({}, req.body, { 
        new: true,
        sort: { createdAt: -1 }, // S'assure de cibler le plus récent si plusieurs existent
        upsert: true // Si aucun document n'existe, il en crée un
    });
    
    res.json(about);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la mise à jour de About", error });
  }
};