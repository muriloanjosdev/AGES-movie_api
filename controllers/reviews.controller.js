const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

// FUNC CRIA REVIEW
const createReview = async (req, res) => {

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
}

// FUNC LE TODAS REVIEWS de um filme
const readMovieReview = async (req, res) => {
    const idMovie = req.params.idMovie
    const reviews = await prisma.review.findMany({
        where: {
            movieId: idMovie
        }
    });

    res.status(200).json(reviews);
};

// FUNC LE TODAS REVIEWS de um user
const readUserReview = async (req, res) => {
    const idUser = req.params.idUser
    const reviews = await prisma.review.findMany({
        where: {
            userId: idUser
        }
    });

    res.status(200).json(reviews);
};

// FUNC EDITA REVIEW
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

// FUNC DELETA REVIEW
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
    readMovieReview,
    readUserReview,
    updateReview,
    deleteReview
}

