import * as avaliacoesService from "../services/avaliacoes.service.js";

export async function listarPorUsuario(req, res, next) {
  try {
    const data = await avaliacoesService.listarPorUsuarioAvaliado(
      req.params.id,
    );
    res.json({
      success: true,
      data,
      message: "Avaliações listadas.",
    });
  } catch (err) {
    next(err);
  }
}

export async function criar(req, res, next) {
  try {
    const avaliacao = await avaliacoesService.criar(req.body ?? {}, req.user.id);
    res.status(201).json({
      success: true,
      data: { avaliacao },
      message: "Avaliação registrada com sucesso.",
    });
  } catch (err) {
    next(err);
  }
}
