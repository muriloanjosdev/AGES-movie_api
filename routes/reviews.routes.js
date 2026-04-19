const { Router } = require('express')

const router = Router()

const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()


//IMPORTA AS FUNCS
const reviewsController = require('../controllers/reviews.controller')

//ROTAS
router.post('/', reviewsController.createReview)

router.get('/movie/:idMovie', reviewsController.readMovieReview)

router.get('/user/:idUser', reviewsController.readUserReview)

router.put('/:id', reviewsController.updateReview)

router.delete('/:id', reviewsController.deleteReview)

module.exports = router


/*
{
  "comment": "",
  "stars": 5,
  "movieId": "",
  "userId": ""    
}
*/