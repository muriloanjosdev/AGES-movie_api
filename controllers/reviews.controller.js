const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

// FUNC CRIA USUARIO
const createReview = async (req, res) => {
    const review = await prisma.review.create({
        data: {
            comment: req.body.comment,
            stars: req.body.stars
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

/*
{
  "comment": "Filme incrível, adorei a fotografia!",
  "stars": 5,
  "movieId": "65f1234567890abcdef12345", // ID de um filme que já existe
  "userId": "65f9876543210fedcba54321"    // ID de um usuário que já existe
}

*/