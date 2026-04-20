const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

/**
 * Cria um novo usuário.
 * Salva no banco com: username e password.
 * O username deve ser único — retorna P2002 se já estiver em uso.
 */
const createUser = async (req, res) => {
    try {
        const user = await prisma.user.create({
            data: {
                username: req.body.username,
                password: req.body.password
            }
        })
        res.status(201).json(user)
    } catch (error) {
        if (error.code === 'P2002') {
            return res.status(409).json({ error: "Username já está em uso" })
        }
        res.status(500).json({ error: "Erro ao criar usuário" })
    }
}

/**
 * Lista todos os usuários cadastrados.
 * Retorna um array com todos os usuários do banco.
 */
const readUser = async (req, res) => {
    try {
        const user = await prisma.user.findMany()
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar usuários" })
    }
}

/**
 * Edita um usuário pelo ID.
 * Atualiza username e password com base no ID da URL.
 * Apenas retorna P2025 se o ID (24 caracteres) não exeistir.
 * Retorna P2002 se o novo username já estiver em uso.
 */
const updateUser = async (req, res) => {
    try {
        const user = await prisma.user.update({
            where: {
                id: req.params.id
            },
            data: {
                username: req.body.username,
                password: req.body.password
            }
        })
        res.status(200).json(user)
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: "Usuário não encontrado" })
        }
        if (error.code === 'P2002') {
            return res.status(409).json({ error: "Username já está em uso" })
        }
        res.status(500).json({ error: "Erro ao atualizar usuário" })
    }
}

/**
 * Deleta um usuário pelo ID.
 * Remove o usuário e todas as suas reviews automaticamente (cascade delete).
 * Apenas retorna P2025 se o ID (24 caracteres) não exeistir.
 */
const deleteUser = async (req, res) => {
    try {
        await prisma.user.delete({
            where: {
                id: req.params.id
            }
        })
        res.status(200).json({ message: "Usuário deletado" })
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: "Usuário não encontrado" })
        }
        res.status(500).json({ error: "Erro ao deletar usuário" })
    }
}


module.exports = {
    createUser,
    readUser,
    updateUser,
    deleteUser
}