import { Router } from "express";
import {
  getAllComps,
  createComp,
  updateComp,
  deleteComp,
} from "../controllers/compController.js";

const router = Router();

router.get("/", getAllComps);
router.post("/", createComp);
router.put("/", updateComp);
router.delete("/:id", deleteComp);

export default router;
