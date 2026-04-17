const express = require('express')
const app = express()
const port = 3010

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const moviesRoutes = require('./routes/movies.routes') // importa

app.use(express.json())
app.use('/movies', moviesRoutes) // registra

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

/* 

MongoDB user: murilodosanjosdev
MongoDB pass: grafite134652aventura

*/