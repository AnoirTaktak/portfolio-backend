import { Router } from "express";
import {
  getAllFormations,
  createFormation,
  updateFormation,
  deleteFormation,
} from "../controllers/formationController.js";

const router = Router();

router.get("/", getAllFormations);
router.post("/", createFormation);
router.put("/:id", updateFormation);
router.delete("/:id", deleteFormation);

export default router;
