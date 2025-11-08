import { Request, Response } from "express";
import Hero from "../models/Hero.js";

// Récupérer le Hero (un seul)
export const getHero = async (_req: Request, res: Response) => {
  try {
    const hero = await Hero.findOne();
    res.json(hero);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la récupération du Hero", error });
  }
};

// Créer ou mettre à jour le Hero
export const upsertHero = async (req: Request, res: Response) => {
  try {
    const hero = await Hero.findOneAndUpdate({}, req.body, { new: true, upsert: true });
    res.json(hero);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la mise à jour du Hero", error });
  }
};
