const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

/**
 * Cria uma nova review.
 * Vincula a review a um filme e um usuário via movieId e userId.
 * Retorna P2025 se o filme ou usuário não existir.
 */
const createReview = async (req, res) => {
    try {
        const review = await prisma.review.create({
            data: {
                comment: req.body.comment,
                stars: req.body.stars,
                movie: {
                    connect: { id: req.body.movieId }
                },
                user: {
                    connect: { id: req.body.userId }
                }
            }
        })
        res.status(201).json(review)
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: "Filme  e/ou usuário não encontrado" })
        } else {
            res.status(500).json({ error: "Erro ao criar review"})
        }
    }
}

/**
 * Lista todas as reviews de um filme específico.
 * Busca pelo movieId passado como parâmetro na URL.
 */
const readMovieReview = async (req, res) => {
    try {
        const idMovie = req.params.idMovie
        const reviews = await prisma.review.findMany({
            where: {
                movieId: idMovie
            }
        });

        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({ error: "Erro ao bucar reviews do filme" })
    }
};

/**
 * Lista todas as reviews de um usuário específico.
 * Busca pelo userId passado como parâmetro na URL.
 */
const readUserReview = async (req, res) => {
    try {
        const idUser = req.params.idUser
        const reviews = await prisma.review.findMany({
            where: {
                userId: idUser
            }
        });

        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar reviews do usuário" })
    }
};

/**
 * Edita uma review pelo ID.
 * Atualiza apenas comment e stars — não permite trocar o filme ou usuário.
 * Retorna P2025 se a review não existir.
 */
const updateReview = async (req, res) => {
    try {
        const review = await prisma.review.update({
            where: {
                id: req.params.id
            },
            data: {
                comment: req.body.comment,
                stars: req.body.stars
            }
        })
        res.status(200).json(review)
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: "Review não encontrada" })
        } else {
            console.log(error.code)
            res.status(500).json({ error: "Erro ao editar review" })
        }
    }
}

/**
 * Deleta uma review pelo ID.
 * Remove a review do banco com base no ID fornecido na URL.
 * Apenas retorna P2025 se o ID (24 caracteres) não exeistir.
 */
const deleteReview = async (req, res) => {
    try {
        await prisma.review.delete({
            where: {
                id: req.params.id
            }
        })
        res.status(200).json({ message: "Review deleted" })
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: "Review não encontrada" })
        } else {
            res.status(500).json({ error: "Erro deletar review" })
        }
    }
}


module.exports = {
    createReview,
    readMovieReview,
    readUserReview,
    updateReview,
    deleteReview
}

