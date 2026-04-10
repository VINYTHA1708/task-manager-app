/**
 * Global error handling middleware.
 * Catches any unhandled errors passed via next(err).
 */
function errorHandler(err, req, res, next) {
  console.error('[Error]', err.message || err);

  const status = err.status || 500;
  res.status(status).json({
    error: err.message || 'An unexpected error occurred.',
  });
}

module.exports = errorHandler;
