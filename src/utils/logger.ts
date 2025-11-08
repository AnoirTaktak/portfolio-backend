import winston from "winston";
import path from "path";
import fs from "fs";

// Créer le dossier de logs s’il n’existe pas encore
const logDir = "logs";
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

// Configuration du format des logs
const logFormat = winston.format.printf(({ level, message, timestamp }) => {
  return `[${timestamp}] ${level}: ${message}`;
});

// Configuration principale du logger
const logger = winston.createLogger({
  level: "info", // peut être "debug", "info", "warn", "error"
  format: winston.format.combine(
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.colorize(),
    logFormat
  ),
  transports: [
    // Affiche dans la console (dev)
    new winston.transports.Console(),

    // Fichier général (info, warning, etc.)
    new winston.transports.File({
      filename: path.join(logDir, "combined.log"),
    }),

    // Fichier spécial pour les erreurs
    new winston.transports.File({
      filename: path.join(logDir, "error.log"),
      level: "error",
    }),
  ],
});

export default logger;
