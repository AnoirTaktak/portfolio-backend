import { Router } from "express";
import { getHero, updateHero,createHero } from "../controllers/heroController.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

// Récupérer le Hero
router.get("/", getHero);

// Créer ou mettre à jour le Hero
router.post("/",authMiddleware, createHero);
router.put("/",authMiddleware, updateHero);

export default router;
