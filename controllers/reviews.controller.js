const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

// FUNC CRIA USUARIO
const createReview = async (req, res) => {
    const review = await prisma.review.create({
        data: {
            comment: req.body.comment,
            stars: req.body.stars,
            movieId: req.body.movieId,
            userId: req.body.userId
        }
    })
    res.status(201).json(review)
}
// FUNC LE TODOS USUARIOS
const readReview = async (req, res) => {
    const review = await prisma.review.findMany()
    res.status(200).json(review)
}
// FUNC EDITA USUARIO
const updateReview = async (req, res) => {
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
}
// FUNC DELETA USUARIO
const deleteReview = async (req, res) => {
    await prisma.review.delete({
        where: {
            id: req.params.id
        }
    })
    res.status(200).json({ message: "Review deleted" })
}


module.exports = {
    createReview,
    readReview,
    updateReview,
    deleteReview
}