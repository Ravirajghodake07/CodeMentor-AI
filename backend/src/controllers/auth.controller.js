const authService = require('../services/auth.service')

const register = async (request, response, next) => {
  try {
    const authData = await authService.register(request.body)
    return response.status(201).json({ success: true, message: 'Account created successfully', data: authData })
  } catch (error) {
    return next(error)
  }
}

const login = async (request, response, next) => {
  try {
    const authData = await authService.login(request.body)
    return response.status(200).json({ success: true, message: 'Login successful', data: authData })
  } catch (error) {
    return next(error)
  }
}

const getProfile = async (request, response, next) => {
  try {
    const user = await authService.getProfile(request.userId)
    return response.status(200).json({ success: true, message: 'Profile retrieved successfully', data: user })
  } catch (error) {
    return next(error)
  }
}

module.exports = { getProfile, login, register }
