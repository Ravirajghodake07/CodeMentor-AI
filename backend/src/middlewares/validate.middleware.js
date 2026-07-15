const AppError = require('../utils/appError')

const validateBody = (schema) => (request, response, next) => {
  const result = schema.safeParse(request.body)

  if (!result.success) {
    const message = result.error.issues.map((issue) => issue.message).join(', ')
    return next(new AppError(message, 400))
  }

  request.body = result.data
  return next()
}

module.exports = { validateBody }
