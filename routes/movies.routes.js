const { Router } = require('express')

const router = Router()

const movies = [{

    id: 5,
    title: "The Passion of the Christ",
    description: "A representação das últimas 12 horas da vida de Jesus Cristo, desde o jardim do Getsêmani até a crucificação.",
    director: "Mel Gibson",
    year: 2004,
    genre: "Biblical drama"
    
  }]

router.post('/', (req, res) => {
  movies.push(req.body)
  res.status(201).send('deu certo =)')
})

router.get('/', (req, res) => {
  res.json(movies)
})

module.exports = router