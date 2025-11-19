import { Router } from "express";
import {
  getAllFormations,
  createFormation,
  updateFormation,
  deleteFormation,
} from "../controllers/formationController.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.get("/", getAllFormations);
router.post("/",authMiddleware, createFormation);
router.put("/",authMiddleware, updateFormation);
router.delete("/:id",authMiddleware, deleteFormation);

export default router;
