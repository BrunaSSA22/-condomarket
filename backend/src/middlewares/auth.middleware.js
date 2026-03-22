import { verifyAccessToken } from "../lib/jwt.js";

/**
 * Exige header `Authorization: Bearer <token>`.
 * Preenche `req.user` com `{ id, email, status }`.
 */
export function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      data: null,
      message: "Token de autenticação não informado.",
    });
  }

  const token = header.slice("Bearer ".length).trim();
  if (!token) {
    return res.status(401).json({
      success: false,
      data: null,
      message: "Token de autenticação não informado.",
    });
  }

  try {
    const payload = verifyAccessToken(token);
    req.user = {
      id: payload.sub,
      email: payload.email,
      status: payload.status,
      role: payload.role ?? "MORADOR",
    };
    next();
  } catch {
    return res.status(401).json({
      success: false,
      data: null,
      message: "Token inválido ou expirado.",
    });
  }
}
