const { Router } = require('express')

const router = Router()

const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

// FUNC CRIA USUARIO
const createUser = async (req, res) => {
    const user = await prisma.user.create({
        data: {
            username: req.body.username,
            email: req.body.email,
            password: req.body.director
        }
    })
    res.status(201).json(user)
}
// FUNC LE TODOS USUARIOS
const readUser = async (req, res) => {
    const user = await prisma.user.findMany()
    res.status(200).json(user)
}
// FUNC EDITA USUARIO
const updateUser = async (req, res) => {
    const user = await prisma.user.update({
        where: {
            id: req.params.id
        },
        data: {
            username: req.body.username,
            email: req.body.email,
            password: req.body.director
        }
    })
    res.status(200).json(user)
}
// FUNC DELETA USUARIO
const deleteUser = async (req, res) => {
    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })
    res.status(200).json({ message: "User deleted" })
}


module.exports = {
    createUser,
    readUser,
    updateUser,
    deleteUser
}