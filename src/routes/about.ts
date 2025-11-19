import { Router } from "express";
import { getAbout, updateAbout, createAbout } from "../controllers/aboutController.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

// Récupérer la section About
router.get("/", getAbout);

// Créer la section About (pour l'initialisation)
router.post("/",authMiddleware, createAbout);

// Mettre à jour la section About (utilise findOneAndUpdate sans ID)
router.put("/",authMiddleware, updateAbout); 

export default router;