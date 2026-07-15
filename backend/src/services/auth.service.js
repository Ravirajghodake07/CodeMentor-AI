const bcrypt = require('bcrypt')
const userRepository = require('../repositories/user.repository')
const AppError = require('../utils/appError')
const generateToken = require('../utils/generateToken')

const buildAuthResponse = (user) => ({ user, token: generateToken(user.id) })

const register = async ({ name, email, password }) => {
  const existingUser = await userRepository.findByEmail(email)

  if (existingUser) throw new AppError('An account with this email already exists', 409)

  const passwordHash = await bcrypt.hash(password, 12)
  const user = await userRepository.create({ name, email, password: passwordHash })

  return buildAuthResponse(user)
}

const login = async ({ email, password }) => {
  const user = await userRepository.findByEmail(email)

  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new AppError('Invalid email or password', 401)
  }

  return buildAuthResponse({ id: user.id, name: user.name, email: user.email, createdAt: user.createdAt })
}

const getProfile = async (userId) => {
  const user = await userRepository.findPublicById(userId)

  if (!user) throw new AppError('User not found', 404)

  return user
}

module.exports = { getProfile, login, register }
