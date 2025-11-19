import { Router } from "express";
import {
  getAllComps,
  createComp,
  updateComp,
  deleteComp,
} from "../controllers/compController.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.get("/", getAllComps);
router.post("/",authMiddleware, createComp);
router.put("/",authMiddleware, updateComp);
router.delete("/:id",authMiddleware, deleteComp);

export default router;
