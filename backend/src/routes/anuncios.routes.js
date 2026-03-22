import { Router } from "express";
import * as anunciosController from "../controllers/anuncios.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", anunciosController.listar);
router.get("/:id", anunciosController.obter);

router.post("/", authMiddleware, anunciosController.criar);
router.put("/:id", authMiddleware, anunciosController.atualizar);
router.patch("/:id/status", authMiddleware, anunciosController.atualizarStatus);
router.delete("/:id", authMiddleware, anunciosController.remover);

export default router;
