import { Request, Response } from "express";
import About from "../models/About.js";

/**
 * ➕ Créer une section About
 */
export const createAbout = async (req: Request, res: Response) => {
  try {
    const about = new About(req.body);
    await about.save();
    res.status(201).json(about);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur lors de la création", error });
  }
};

/**
 * 📄 Récupérer la dernière version de la section About
 */
export const getAbout = async (req: Request, res: Response) => {
  try {
    const about = await About.findOne().sort({ createdAt: -1 });
    res.json(about);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur lors de la récupération", error });
  }
};

/**
 * ✏️ Mettre à jour la section About
 */
export const updateAbout = async (req: Request, res: Response) => {
  try {
    const about = await About.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!about) return res.status(404).json({ message: "Section non trouvée" });
    res.json(about);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur lors de la mise à jour", error });
  }
};

/**
 * 🗑️ Supprimer une section About
 */
export const deleteAbout = async (req: Request, res: Response) => {
  try {
    const about = await About.findByIdAndDelete(req.params.id);
    if (!about) return res.status(404).json({ message: "Section non trouvée" });
    res.json({ message: "Section supprimée avec succès" });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur lors de la suppression", error });
  }
};
