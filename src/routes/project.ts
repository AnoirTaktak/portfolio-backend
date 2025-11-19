import { Router } from "express";
import {
  getAllProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.get("/", getAllProjects);
router.post("/",authMiddleware, createProject);
router.put("/", authMiddleware, updateProject);
router.delete("/:id", authMiddleware, deleteProject);

export default router;
