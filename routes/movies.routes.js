const { Router } = require('express')

const router = Router()

const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

//CRIAR FILME
router.post('/', async (req, res) => {

  const movie = await prisma.movie.create({
    data: {
      title: req.body.title,
      description: req.body.description,
      director: req.body.director,
      year: req.body.year,
      genre: req.body.genre
    }
  })

  res.status(201).json(movie)
})

//LER TODOS FILMES
router.get('/', async (req, res) => {

  const movies = await prisma.movie.findMany() 

  res.status(200).json(movies)
})

//EDITAR UM FILME - por id
router.put('/:id', async (req, res) => {

  const movie = await prisma.movie.update({
    where: {
      id: req.params.id
    },
    data: {
      title: req.body.title,
      description: req.body.description,
      director: req.body.director,
      year: req.body.year,
      genre: req.body.genre
    }
  })

  res.status(200).json(movie)
})

//DELETER UM FILME - por id
router.delete('/:id', async (req, res) =>{
  
  await prisma.movie.delete({ 
    where: {
      id: req.params.id
    }
  })
  res.status(200).json({message: "Movie deleted"})
})

module.exports = router

