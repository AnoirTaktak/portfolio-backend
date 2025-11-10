import { Request, Response } from "express";
import Project from "../models/Project.js";

export const getAllProjects = async (_req: Request, res: Response) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la récupération des projets", error });
  }
};

export const createProject = async (req: Request, res: Response) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la création du projet", error });
  }
};

export const updateProject = async (req: Request, res: Response) => {
  try {
    const newProjectData = req.body;
    // 1. Supprimer TOUS les projets existants
    await Project.deleteMany({}); 

    // 🚨 CORRECTION : Nettoyer les anciens _id des objets entrants
    const cleanedData = newProjectData.map((project: any) => {
        // Assurez-vous que l'_id n'est pas envoyé, permettant à Mongoose d'en générer un nouveau
        const { _id, ...rest } = project;
        return rest; 
    });

    // 2. Insérer le nouveau tableau COMPLET
    if (cleanedData.length > 0) {
        // Utilisez cleanedData ici
        const result = await Project.insertMany(cleanedData);
        return res.status(200).json(result);
    }
    return res.status(200).json([]);
  } catch (error) {
    console.error("Erreur lors du remplacement de la collection Projets :", error);
    res.status(500).json({ 
        message: "Échec de la sauvegarde complète des projets. (Vérifiez les données de validation)", 
        error 
    });
  }
};

export const deleteProject = async (req: Request, res: Response) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Projet supprimé" });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression du projet", error });
  }
};
