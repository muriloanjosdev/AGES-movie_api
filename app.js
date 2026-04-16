const express = require('express')
const app = express()
const port = 3010

const moviesRoutes = require('./routes/movies.routes') // importa

app.use(express.json())
app.use('/movies', moviesRoutes) // registra

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})