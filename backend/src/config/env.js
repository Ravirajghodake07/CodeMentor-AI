const dotenv = require('dotenv')

dotenv.config()

module.exports = {
  port: Number(process.env.PORT) || 5000,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
}
