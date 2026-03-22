import { Router } from "express";
import * as conversasController from "../controllers/conversas.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.use(authMiddleware);

router.get("/", conversasController.listar);
router.post("/", conversasController.iniciar);

router.get("/:id/mensagens", conversasController.listarMensagens);
router.post("/:id/mensagens", conversasController.enviarMensagem);
router.patch("/:id/lida", conversasController.marcarLidas);

export default router;
