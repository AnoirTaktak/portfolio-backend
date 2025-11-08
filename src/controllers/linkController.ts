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

export const updateLink = async (req: Request, res: Response) => {
  try {
    const link = await Link.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(link);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la mise à jour du lien", error });
  }
};

export const deleteLink = async (req: Request, res: Response) => {
  try {
    await Link.findByIdAndDelete(req.params.id);
    res.json({ message: "Lien supprimé" });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression du lien", error });
  }
};
