const { Router } = require('express')

const router = Router()

//IMPORTA AS FUNCS
const reviewsController = require('../controllers/reviews.controller')

//IMPORTA OS MIDDLEWARES
const { validateReview } = require('../middlewares/validation.middleware')

//ROTAS
router.post('/', validateReview, reviewsController.createReview)

router.get('/movie/:idMovie', reviewsController.readMovieReview)

router.get('/user/:idUser', reviewsController.readUserReview)

router.put('/:id', validateReview, reviewsController.updateReview)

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