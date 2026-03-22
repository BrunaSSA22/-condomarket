import * as authService from "../services/auth.service.js";

export async function cadastro(req, res, next) {
  try {
    const usuario = await authService.cadastro(req.body);
    res.status(201).json({
      success: true,
      data: { usuario },
      message: "Cadastro realizado. Sua conta está pendente de aprovação.",
    });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { token, usuario } = await authService.login(req.body);
    res.json({
      success: true,
      data: { token, usuario },
      message: "Login realizado com sucesso.",
    });
  } catch (err) {
    next(err);
  }
}
