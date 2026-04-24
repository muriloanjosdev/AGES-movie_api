const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

const bcrypt = require('bcryptjs')

/**
 * Cria um novo usuário.
 * Gera um salt da senha e salva no banco username e hashadPass
 * O username deve ser único — retorna P2002 se já estiver em uso.
 */
const createUser = async (req, res) => {
    try {
        const salt = await bcrypt.genSalt(6)
        const hashedPass = await bcrypt.hash(req.body.password, salt)

        const user = await prisma.user.create({
            data: {
                username: req.body.username,
                password: hashedPass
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
// const updateUser = async (req, res) => {
//     try {
//         const user = await prisma.user.update({
//             where: {
//                 id: req.params.id
//             },
//             data: {
//                 username: req.body.username,
//                 password: req.body.password
//             }
//         })
//         res.status(200).json(user)
//     } catch (error) {
//         if (error.code === 'P2025') {
//             return res.status(404).json({ error: "Usuário não encontrado" })
//         }
//         if (error.code === 'P2002') {
//             return res.status(409).json({ error: "Username já está em uso" })
//         }
//         res.status(500).json({ error: "Erro ao atualizar usuário" })
//     }
// }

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

const LoginUser = async (req, res) => {
    try{
        const username = req.body.username
        const password = req.body.password

        const user = await prisma.user.findUnique({
            where: { username: username }
        })

        //a chegagem é dentro do try pois se o user não for encontrado, o Prisma retorna null e não cai no catch
        if (!user){
            return res.status(401).json({ error: "Usuário ou senha incorretos"})
        }

        //compara a senha digitada com a senha criptografada do banco
        const isValidPass = await bcrypt.compare(password, user.password)

        if (!isValidPass) {
            return res.status(401).json({ error: "Usuário ou senha incorretos"})
        }

        res.status(200).json({ message: "Login realizado com sucesso!"})

    }catch(error){
        res.status(500).json({error: "Erro ao entrar na conta"})
    }
}


module.exports = {
    createUser,
    readUser,
    //updateUser,
    deleteUser,
    LoginUser
}