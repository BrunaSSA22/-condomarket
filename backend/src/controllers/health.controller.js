import * as healthService from "../services/health.service.js";

export async function getHealth(req, res, next) {
  try {
    res.json({
      success: true,
      data: {
        name: "CondoMarket",
        status: "ok",
        timestamp: new Date().toISOString(),
      },
      message: "Serviço disponível.",
    });
  } catch (err) {
    next(err);
  }
}

export async function getReady(req, res, next) {
  try {
    await healthService.checkDatabase();
    res.json({
      success: true,
      data: { status: "ready", database: "connected" },
      message: "Banco de dados conectado.",
    });
  } catch (err) {
    next(
      Object.assign(new Error("Banco de dados indisponível"), {
        statusCode: 503,
        cause: err,
      }),
    );
  }
}
