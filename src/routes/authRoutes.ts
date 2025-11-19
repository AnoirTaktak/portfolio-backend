import { Router } from "express";
import { registerAdmin, loginAdmin } from "../controllers/authController.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.post("/register", authMiddleware, registerAdmin); // seul un admin peut créer

router.post("/login", loginAdmin);

export default router;
