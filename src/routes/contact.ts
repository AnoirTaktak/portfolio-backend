import { Router } from "express";
import {
  getAllContacts,
  createContact,
  deleteContact,
  updateContact,
} from "../controllers/contactController.js";

const router = Router();

router.get("/", getAllContacts);
router.post("/", createContact);
router.put("/:id", updateContact);
router.delete("/:id", deleteContact);

export default router;
