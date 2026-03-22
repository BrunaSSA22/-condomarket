import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";

const router = Router();

router.post("/cadastro", authController.cadastro);
router.post("/login", authController.login);

export default router;
