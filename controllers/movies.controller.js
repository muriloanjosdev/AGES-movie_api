const { Router } = require('express')

const router = Router()

const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

// FUNC CRIA FILME
const createMovie = async (req, res) => {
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
}
// FUNC LE TODOS FILMES
const readMovie = async (req, res) => {
    const movies = await prisma.movie.findMany()
    res.status(200).json(movies)
}
// FUNC EDITA FILME
const updateMovie = async (req, res) => {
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
}
// FUNC DELETA FILME
const deleteMovie = async (req, res) => {
    await prisma.movie.delete({
        where: {
            id: req.params.id
        }
    })
    res.status(200).json({ message: "Movie deleted" })
}

module.exports = {
    createMovie,
    readMovie,
    updateMovie,
    deleteMovie
}
