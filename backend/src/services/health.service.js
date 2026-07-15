const getHealth = () => ({
  status: 'ok',
  timestamp: new Date().toISOString(),
})

module.exports = { getHealth }
