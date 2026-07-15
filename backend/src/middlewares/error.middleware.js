const errorHandler = (error, request, response, next) => {
  const statusCode = error.statusCode || 500
  const message = statusCode === 500 ? 'Internal server error' : error.message

  return response.status(statusCode).json({ success: false, message })
}

const notFoundHandler = (request, response) => {
  return response.status(404).json({ success: false, message: 'Route not found' })
}

module.exports = { errorHandler, notFoundHandler }
