import * as categoriasService from "../services/categorias.service.js";

export async function listar(req, res, next) {
  try {
    const categorias = await categoriasService.listarPublico();
    res.json({
      success: true,
      data: { categorias },
      message: "Categorias listadas.",
    });
  } catch (err) {
    next(err);
  }
}
