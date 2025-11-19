import { Router } from "express";
import {
  getAllContacts,
  createContact,
  deleteContact,
  updateContact, // Ce contrôleur devra être mis à jour
} from "../controllers/contactController.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.get("/", getAllContacts);
router.post("/",authMiddleware, createContact);
// 🛑 CORRECTION ICI : RETIRER '/:id'
router.put("/",authMiddleware, updateContact); 
router.delete("/:id",authMiddleware, deleteContact);

export default router;