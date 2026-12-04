const invalidBodyErrors = new Set([
  'charset.unsupported',
  'encoding.unsupported',
  'entity.parse.failed',
  'entity.too.large',
  'request.aborted',
  'request.size.invalid',
]);

export class ApiError extends Error {
  constructor(status, code, message, fields = {}) {
    super(message);
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

export function validationError(fields) {
  return new ApiError(400, 'VALIDATION', 'Check the highlighted fields.', fields);
}

export function sendApiError(error, _request, response, next) {
  if (response.headersSent) return next(error);

  let reply = error;
  if (!(error instanceof ApiError)) {
    reply = invalidBodyErrors.has(error?.type)
      ? validationError({ body: 'Send a valid JSON object within the request size limit.' })
      : new ApiError(500, 'INTERNAL_ERROR', 'The server could not complete the request.');
  }
  return response.status(reply.status).json({
    error: { code: reply.code, message: reply.message, fields: reply.fields },
  });
}
