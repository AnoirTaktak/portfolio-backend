import { Router } from "express";
import {
  getAllLinks,
  createLink,
  updateLink,
  deleteLink,
} from "../controllers/linkController.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.get("/", getAllLinks);
router.post("/",authMiddleware, createLink);
router.put("/", authMiddleware,updateLink);
router.delete("/:id",authMiddleware, deleteLink);

export default router;
