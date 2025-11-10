import { Request, Response } from "express";
import Contact from "../models/Contact.js";

export const getAllContacts = async (_req: Request, res: Response) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la récupération des messages", error });
  }
};

export const createContact = async (req: Request, res: Response) => {
  try {
    const contact = await Contact.create(req.body);
    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de l’envoi du message", error });
  }
};

export const updateContact = async (req: Request, res: Response) => {
try {
 const newContactData = req.body; // C'est un tableau de tous les objets Contact

// Logique de remplacement :
// 1. Supprimer TOUS les documents existants dans la collection
 await Contact.deleteMany({}); 

 // 2. Insérer le nouveau tableau COMPLET de données envoyé par le frontend
    // Si le tableau est vide, cela signifie que toutes les données ont été supprimées.
    if (newContactData.length > 0) {
        const result = await Contact.insertMany(newContactData);
        return res.status(200).json(result);
    }
    
 // Si le tableau est vide, on renvoie une réponse de succès
    return res.status(200).json([]);
    
} catch (error) {
 // En cas d'erreur (ex: validation Mongoose)
console.error("Erreur lors du remplacement de la collection :", error);
 res.status(500).json({ 
        message: "Échec de la sauvegarde complète de la collection.", 
        error 
    });
 }
};

export const deleteContact = async (req: Request, res: Response) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: "contact supprimé" });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression du message", error });
  }
};