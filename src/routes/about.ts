import { Router } from "express";
import { getAbout, updateAbout, createAbout } from "../controllers/aboutController.js";

const router = Router();

// Récupérer la section About
router.get("/", getAbout);

// Créer la section About (pour l'initialisation)
router.post("/", createAbout);

// Mettre à jour la section About (utilise findOneAndUpdate sans ID)
router.put("/", updateAbout); 

export default router;