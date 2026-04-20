const { Router } = require('express')

const router = Router()

//IMPORTA AS FUNCS
const moviesController = require('../controllers/movies.controller')

//IMPORTA OS MIDDLEWARES
const { validateMovie } = require('../middlewares/validation.middleware')

//ROTAS
router.post('/', validateMovie, moviesController.createMovie)

router.get('/', moviesController.readMovie)

router.put('/:id', validateMovie, moviesController.updateMovie)

router.delete('/:id', moviesController.deleteMovie)


module.exports = router


/*
{
  "title": "",
  "description": "",
  "director": "",
  "year": "",
  "genre": ""
}
*/