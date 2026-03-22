import * as conversasService from "../services/conversas.service.js";

export async function listar(req, res, next) {
  try {
    const conversas = await conversasService.listarPorUsuario(req.user.id);
    res.json({
      success: true,
      data: { conversas },
      message: "Conversas listadas.",
    });
  } catch (err) {
    next(err);
  }
}

export async function iniciar(req, res, next) {
  try {
    const { conversa, jaExistia } = await conversasService.iniciarOuObter({
      anuncioId: req.body?.anuncioId,
      usuarioId: req.user.id,
    });
    res.status(jaExistia ? 200 : 201).json({
      success: true,
      data: { conversa, jaExistia },
      message: jaExistia
        ? "Conversa já existente retornada."
        : "Conversa iniciada.",
    });
  } catch (err) {
    next(err);
  }
}

export async function listarMensagens(req, res, next) {
  try {
    const mensagens = await conversasService.listarMensagens(
      req.params.id,
      req.user.id,
    );
    res.json({
      success: true,
      data: { mensagens },
      message: "Mensagens listadas.",
    });
  } catch (err) {
    next(err);
  }
}

export async function enviarMensagem(req, res, next) {
  try {
    const mensagem = await conversasService.enviarMensagem(
      req.params.id,
      req.user.id,
      req.body ?? {},
    );
    res.status(201).json({
      success: true,
      data: { mensagem },
      message: "Mensagem enviada.",
    });
  } catch (err) {
    next(err);
  }
}

export async function marcarLidas(req, res, next) {
  try {
    const resultado = await conversasService.marcarComoLidas(
      req.params.id,
      req.user.id,
    );
    res.json({
      success: true,
      data: resultado,
      message: "Mensagens marcadas como lidas.",
    });
  } catch (err) {
    next(err);
  }
}
