// src/controllers/heroController.ts (VERSION FINALE ET RECOMMANDÉE)

import { Request, Response } from "express";
import Hero from "../models/Hero.js";
import { IHero } from "../models/Hero.js"; // Importez l'interface si vous utilisez TypeScript

// --- 1. GET Hero (Récupère l'unique ou le plus récent) ---
export const getHero = async (_req: Request, res: Response) => {
    try {
        // Tente de trouver le document le plus récent
        const hero = await Hero.findOne().sort({ createdAt: -1 });
        
        // C'est souvent mieux de renvoyer un 200 avec null/{} plutôt qu'un 404 
        // pour les entités statiques, mais le 404 est acceptable.
        if (!hero) {
            // Renvoyer 200 avec un tableau vide ou un objet null/vide est une pratique courante
            // pour éviter les erreurs côté client si la BDD est vide.
            return res.status(200).json(null);
        }
        
        res.status(200).json(hero);
    } catch (error) {
        // Le log d'erreur côté serveur est essentiel ici
        console.error("Erreur dans getHero:", error); 
        res.status(500).json({ message: "Erreur serveur lors de la récupération de Hero", error: (error as Error).message });
    }
};

// --- 2. CREATE Hero (Généralement non utilisé si UPSERT est présent, mais conservé pour l'initialisation) ---
export const createHero = async (req: Request, res: Response) => {
    try {
        // Avant de créer, assurez-vous qu'il n'y a pas déjà un document Hero
        const existingHero = await Hero.findOne();
        if (existingHero) {
            return res.status(400).json({ message: "Un document Hero existe déjà. Utilisez PUT pour la mise à jour." });
        }

        const hero = await Hero.create(req.body);
        res.status(201).json(hero);
    } catch (error) {
        console.error("Erreur dans createHero:", error);
        res.status(500).json({ message: "Erreur lors de la création de Hero", error: (error as Error).message });
    }
};

// --- 3. UPDATE Hero (Met à jour ou Crée - Méthode UPSERT) ---
export const updateHero = async (req: Request, res: Response) => {
    // Nettoyage de l'ID potentiellement envoyé par le frontend
    const { _id, ...updateData } = req.body; 

    try {
        // Utilise findOneAndUpdate avec upsert: true pour mettre à jour ou créer en une seule étape
        const updatedHero = await Hero.findOneAndUpdate(
            {}, // Recherche n'importe quel document (le premier trouvé est mis à jour)
            updateData, // Les données à appliquer (sans l'ancien _id si présent)
            { 
                new: true, // Renvoie le document mis à jour (et non l'ancien)
                upsert: true, // CRUCIAL : Crée le document si aucun n'est trouvé
                runValidators: true // S'assure que les données passent le LocalizedTextSchema
            }
        );
        
        res.status(200).json(updatedHero);
    } catch (error) {
        // L'erreur 500 ici est cruciale pour que le frontend VOIE l'échec d'insertion/validation
        console.error("Erreur lors de la mise à jour de Hero:", error);
        res.status(500).json({ message: "Échec de l'enregistrement de Hero", error: (error as Error).message });
    }
};