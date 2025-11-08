import express from "express";
import {
  createAbout,
  getAbout,
  updateAbout,
  deleteAbout,
} from "../controllers/aboutController.js";

const router = express.Router();

// ➕ Créer une section
router.post("/", createAbout);

// 📄 Lire la dernière section
router.get("/", getAbout);

// ✏️ Modifier une section existante
router.put("/:id", updateAbout);

// 🗑️ Supprimer une section
router.delete("/:id", deleteAbout);

export default router;
