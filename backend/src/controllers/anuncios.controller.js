import * as anunciosService from "../services/anuncios.service.js";

export async function listar(req, res, next) {
  try {
    const result = await anunciosService.listarPublico(req.query);
    res.json({
      success: true,
      data: result,
      message: "Anúncios listados.",
    });
  } catch (err) {
    next(err);
  }
}

export async function obter(req, res, next) {
  try {
    const anuncio = await anunciosService.obterPorId(req.params.id);
    res.json({
      success: true,
      data: { anuncio },
      message: "Anúncio encontrado.",
    });
  } catch (err) {
    next(err);
  }
}

export async function criar(req, res, next) {
  try {
    const anuncio = await anunciosService.criar(req.body, req.user.id);
    res.status(201).json({
      success: true,
      data: { anuncio },
      message: "Anúncio criado com sucesso.",
    });
  } catch (err) {
    next(err);
  }
}

export async function atualizar(req, res, next) {
  try {
    const anuncio = await anunciosService.atualizar(
      req.params.id,
      req.body,
      req.user.id,
    );
    res.json({
      success: true,
      data: { anuncio },
      message: "Anúncio atualizado.",
    });
  } catch (err) {
    next(err);
  }
}

export async function remover(req, res, next) {
  try {
    const isAdmin = req.user.role === "ADMIN";
    const result = await anunciosService.remover(
      req.params.id,
      req.user.id,
      isAdmin,
    );
    res.json({
      success: true,
      data: result,
      message: "Anúncio removido.",
    });
  } catch (err) {
    next(err);
  }
}

export async function atualizarStatus(req, res, next) {
  try {
    const isAdmin = req.user.role === "ADMIN";
    const anuncio = await anunciosService.atualizarStatus(
      req.params.id,
      req.body,
      req.user.id,
      isAdmin,
    );
    res.json({
      success: true,
      data: { anuncio },
      message: "Status do anúncio atualizado.",
    });
  } catch (err) {
    next(err);
  }
}
