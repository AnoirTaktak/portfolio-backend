import { Router } from "express";
import {
  getAllContacts,
  createContact,
  deleteContact,
  updateContact, // Ce contrôleur devra être mis à jour
} from "../controllers/contactController.js";

const router = Router();

router.get("/", getAllContacts);
router.post("/", createContact);
// 🛑 CORRECTION ICI : RETIRER '/:id'
router.put("/", updateContact); 
router.delete("/:id", deleteContact);

export default router;