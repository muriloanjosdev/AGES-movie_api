const validateMovie = (req, res, next) => {
    const { title, description, director, year, genre } = req.body

    if (!title || !description || !director || !year || !genre) {
        return res.status(400).json({
            error: "Campos obrigatórios: title, description, director, year e genre"
        })
    }
    next()
}

const validateUser = (req, res, next) => {
    const { username, password } = req.body

    if (!username || !password) {
        return res.status(400).json({
            error: "Campos obrigatórios: username e password"
        })
    }

    if (password.length < 6) {
        return res.status(400).json({
            error: "A senha deve conter pelo menos 6 caracteres"
        })
    }
    next()
}

const validateReview = (req, res, next) => {
    const { comment, stars, movieId, userId } = req.body

    if (!comment || stars === undefined || !movieId || !userId) {
        return res.status(400).json({
            error: "Campos obrigatórios: comment, stars, movieId e userId"
        })
    }

    if (stars < 1 || stars > 5) {
        return res.status(400).json({
            error: "stars deve ser um número inteiro de 1 a 5"  
        })
    }

    if (comment.length <= 0) {
        return res.status(400).json({
            error: "O comment nao pode estar vazio"
        })
    }
    next()
}

module.exports = { validateMovie, validateUser, validateReview }