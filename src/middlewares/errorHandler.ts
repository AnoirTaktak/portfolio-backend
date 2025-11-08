import { Request, Response, NextFunction } from "express";

/**
 * 🧩 Middleware global de gestion d’erreurs
 * Capture toutes les erreurs non gérées dans l’application
 */
export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error("❌ Erreur attrapée :", err);

  // Si une réponse est déjà envoyée, passe à Express
  if (res.headersSent) {
    return next(err);
  }

  // Détermine le code d’état HTTP
  const statusCode = err.status || 500;

  // Réponse JSON structurée
  res.status(statusCode).json({
    success: false,
    message: err.message || "Erreur interne du serveur",
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};
