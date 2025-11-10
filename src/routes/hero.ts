import { Router } from "express";
import { getHero, updateHero,createHero } from "../controllers/heroController.js";

const router = Router();

// Récupérer le Hero
router.get("/", getHero);

// Créer ou mettre à jour le Hero
router.post("/", createHero);
router.put("/", updateHero);

export default router;
