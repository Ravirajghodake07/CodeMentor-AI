const jwt = require('jsonwebtoken')
const { jwtSecret } = require('../config/env')
const AppError = require('../utils/appError')

const authenticate = (request, response, next) => {
  try {
    const authorization = request.headers.authorization

    if (!authorization?.startsWith('Bearer ')) throw new AppError('Authentication is required', 401)

    const token = authorization.slice(7)
    const { userId } = jwt.verify(token, jwtSecret)

    request.userId = userId
    return next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(new AppError('Invalid or expired authentication token', 401))
    }

    return next(error)
  }
}

module.exports = authenticate
