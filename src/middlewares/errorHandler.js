const errorHandler = (err, req, res, next) => {
  console.error('[ERROR]', err.message);
  console.error(err.stack);

  // Se já foi enviado um response, deixar o Express lidar
  if (res.headersSent) {
    return next(err);
  }

  // Erro padrão do servidor
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Erro interno do servidor'
  });
};

const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    error: `Rota não encontrada: ${req.method} ${req.path}`
  });
};

module.exports = {
  errorHandler,
  notFoundHandler
};
