import { Router } from "express";
import * as healthController from "../controllers/health.controller.js";

const router = Router();

router.get("/", healthController.getHealth);
router.get("/ready", healthController.getReady);

export default router;
