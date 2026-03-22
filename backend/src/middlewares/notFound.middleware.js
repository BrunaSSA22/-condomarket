export function notFoundMiddleware(req, res, next) {
  res.status(404).json({
    success: false,
    data: null,
    message: `Rota não encontrada: ${req.method} ${req.originalUrl}`,
  });
}
