const jwt = require('jsonwebtoken')
const { jwtExpiresIn, jwtSecret } = require('../config/env')

const generateToken = (userId) => jwt.sign({ userId }, jwtSecret, { expiresIn: jwtExpiresIn })

module.exports = generateToken
