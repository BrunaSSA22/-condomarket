import { Router } from "express";
import healthRoutes from "./health.routes.js";
import authRoutes from "./auth.routes.js";
import anunciosRoutes from "./anuncios.routes.js";
import conversasRoutes from "./conversas.routes.js";
import avaliacoesRoutes from "./avaliacoes.routes.js";
import categoriasRoutes from "./categorias.routes.js";

const router = Router();

router.use("/health", healthRoutes);
router.use("/auth", authRoutes);
router.use("/categorias", categoriasRoutes);
router.use("/anuncios", anunciosRoutes);
router.use("/conversas", conversasRoutes);
router.use("/avaliacoes", avaliacoesRoutes);

export default router;
