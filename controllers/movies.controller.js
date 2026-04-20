const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

/**
 * Cria um novo filme.
 * Salva no banco com: title, description, director, year e genre.
 */
const createMovie = async (req, res) => {
    try {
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

    } catch (error) {
        res.status(500).json({ error: "Erro ao criar filme" })
    }
}

/**
 * Lista todos os filmes cadastrados.
 * Retorna um array com todos os filmes do banco.
 */
const readMovie = async (req, res) => {
    try {
        const movies = await prisma.movie.findMany()
        res.status(200).json(movies)

    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar filmes" })
    }
}

/**
 * Edita um filme pelo ID.
 * Atualiza todos os campos do filme com base no ID da URL.
 * Apenas retorna P2025 se o ID (24 caracteres) não exeistir.
 */
const updateMovie = async (req, res) => {
    try {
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
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: "Filme não encontrado" })
        } else {
            res.status(500).json({ error: "Erro ao atualizar filme" })
        }
    }
}

/**
 * Deleta um filme pelo ID.
 * Remove o filme do banco de dados com base no ID fornecido na URL.
 * As reviews associadas ao filme são removidas automaticamente (cascade delete).
 * Apenas retorna P2025 se o ID (24 caracteres) não exeistir.
 */
const deleteMovie = async (req, res) => {
    try {
        await prisma.movie.delete({
            where: {
                id: req.params.id
            }
        })
        res.status(200).json({ message: "Filme apagado" })
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: "Filme não encontrado" })
        } else {
            res.status(500).json({ error: "Erro ao deletar filme" })
        }
    }
}

module.exports = {
    createMovie,
    readMovie,
    updateMovie,
    deleteMovie
}
