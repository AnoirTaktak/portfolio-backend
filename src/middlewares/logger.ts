import morgan from "morgan";

/**
 * 🧾 Middleware de log HTTP
 * Format : méthode - chemin - statut - temps de réponse
 */
export const logger = morgan(":method :url :status :res[content-length] - :response-time ms");
