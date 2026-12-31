import { env } from '../config/env.js';
import { ApiError } from '../utils/apiError.js';

export function notFound(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

// Express recognises an error handler by its four arguments.
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  let status = err.statusCode || err.status || 500;
  if (err.name === 'ValidationError' || err.name === 'CastError') status = 400;
  if (err.type === 'entity.too.large') status = 413;
  if (status >= 500) console.error(err);

  res.status(status).json({
    message: status >= 500 && env.isProduction ? 'Something went wrong' : err.message,
    ...(err.details && { errors: err.details }),
  });
}
