const express = require('express')
const app = express()
const port = 3010

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


const moviesRoutes = require('./routes/movies.routes')

app.use(express.json())
app.use('/movies', moviesRoutes) 


const usersRoutes = require('./routes/users.routes')

app.use(express.json())
app.use('/users', usersRoutes)


const reviewsRoutes = require('./routes/reviews.routes')

app.use(express.json())
app.use('/reviews', reviewsRoutes)


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

/* 

MongoDB user: murilodosanjosdev
MongoDB pass: grafite134652aventura

*/

/*

P2002	- Violação de campo único	Username duplicado no createUser - 	409 Conflict
P2025	- Registro não encontrado	update, delete ou connect com ID inexistente - 404 Not Found
P2023	- ObjectId malformado	ID com formato errado (não é um ObjectId válido) - 400 Bad Request

*/