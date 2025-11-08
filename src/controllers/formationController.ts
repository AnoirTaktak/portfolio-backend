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

export const updateFormation = async (req: Request, res: Response) => {
  try {
    const formation = await Formation.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(formation);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la mise à jour", error });
  }
};

export const deleteFormation = async (req: Request, res: Response) => {
  try {
    await Formation.findByIdAndDelete(req.params.id);
    res.json({ message: "Formation supprimée" });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression", error });
  }
};
