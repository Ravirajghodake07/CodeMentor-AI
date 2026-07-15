const cors = require('cors')
const express = require('express')
const { frontendUrl } = require('./config/env')
const { errorHandler, notFoundHandler } = require('./middlewares/error.middleware')
const healthRouter = require('./routes/health.routes')

const app = express()

app.use(cors({ origin: frontendUrl }))
app.use(express.json({ limit: '1mb' }))
app.use('/api/health', healthRouter)
app.use(notFoundHandler)
app.use(errorHandler)

module.exports = app
