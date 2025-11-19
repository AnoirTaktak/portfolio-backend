import { Router } from "express";
import {
  getAllExperiences,
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience,
} from "../controllers/experienceController.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.get("/", getAllExperiences);
router.get("/:id", getExperience);
router.post("/", authMiddleware,createExperience);
router.put("/", authMiddleware, updateExperience);
router.delete("/:id", authMiddleware, deleteExperience);

export default router;
