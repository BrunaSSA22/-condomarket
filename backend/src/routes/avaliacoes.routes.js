import { Router } from "express";
import * as avaliacoesController from "../controllers/avaliacoes.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/usuario/:id", avaliacoesController.listarPorUsuario);
router.post("/", authMiddleware, avaliacoesController.criar);

export default router;
