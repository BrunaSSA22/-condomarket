export function errorMiddleware(err, req, res, next) {
  const status = err.statusCode ?? err.status ?? 500;
  const message =
    status === 500 && process.env.NODE_ENV === "production"
      ? "Erro interno do servidor"
      : err.message ?? "Erro interno do servidor";

  if (status === 500) {
    console.error(err);
  }

  const body = {
    success: false,
    data: null,
    message,
  };

  if (process.env.NODE_ENV === "development" && err.stack) {
    body.details = { stack: err.stack };
  }

  res.status(status).json(body);
}
