const app = require('./app')
const { port } = require('./config/env')

app.listen(port, () => {
  console.log(`CodeMentor AI API is running on port ${port}`)
})
