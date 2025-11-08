import { Router } from "express";
import { getHero, upsertHero } from "../controllers/heroController.js";

const router = Router();

// Récupérer le Hero
router.get("/", getHero);

// Créer ou mettre à jour le Hero
router.post("/", upsertHero);
router.put("/", upsertHero);

export default router;
