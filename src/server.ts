import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import logger from "./utils/logger.js";

import heroRoutes from "./routes/hero.js";
import aboutRoutes from "./routes/about.js";
import expRoutes from "./routes/experience.js";
import formationRoutes from "./routes/formation.js";
import projectRoutes from "./routes/project.js";
import contactRoutes from "./routes/contact.js";
import linkRoutes from "./routes/link.js";
import compRoutes from "./routes/competence.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

connectDB()
  .then(() => logger.info("✅ MongoDB connecté avec succès !"))
  .catch((err) => logger.error("❌ Erreur de connexion MongoDB : " + err));

app.use("/api/hero", heroRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/experiences", expRoutes);
app.use("/api/formations", formationRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/links", linkRoutes);
app.use("/api/competences", compRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => logger.info(`🚀 Serveur démarré sur le port ${PORT}`));
