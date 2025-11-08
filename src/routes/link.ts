import { Router } from "express";
import {
  getAllLinks,
  createLink,
  updateLink,
  deleteLink,
} from "../controllers/linkController.js";

const router = Router();

router.get("/", getAllLinks);
router.post("/", createLink);
router.put("/:id", updateLink);
router.delete("/:id", deleteLink);

export default router;
