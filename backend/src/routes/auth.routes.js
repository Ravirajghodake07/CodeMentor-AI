const express = require('express')
const { getProfile, login, register } = require('../controllers/auth.controller')
const authenticate = require('../middlewares/auth.middleware')
const { validateBody } = require('../middlewares/validate.middleware')
const { loginSchema, registerSchema } = require('../validations/auth.validation')

const authRouter = express.Router()

authRouter.post('/register', validateBody(registerSchema), register)
authRouter.post('/login', validateBody(loginSchema), login)
authRouter.get('/profile', authenticate, getProfile)

module.exports = authRouter
