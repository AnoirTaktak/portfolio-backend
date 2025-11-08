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

export const updateExperience = async (req: Request, res: Response) => {
  try {
    const exp = await Experience.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!exp)
      return res.status(404).json({ message: "Expérience non trouvée" });
    res.json(exp);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la mise à jour", error });
  }
};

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
