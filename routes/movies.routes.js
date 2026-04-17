const { Router } = require('express')

const router = Router()

const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()


//IMPORTA AS FUNCS
const moviesController = require('../controllers/movies.controller')

//ROTAS
router.post('/', moviesController.createMovie)

router.get('/', moviesController.readMovie)

router.put('/:id', moviesController.updateMovie)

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