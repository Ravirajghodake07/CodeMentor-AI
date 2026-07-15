const healthService = require('../services/health.service')

const getHealth = async (request, response, next) => {
  try {
    const health = healthService.getHealth()

    return response.status(200).json({ success: true, message: 'API is healthy', data: health })
  } catch (error) {
    return next(error)
  }
}

module.exports = { getHealth }
