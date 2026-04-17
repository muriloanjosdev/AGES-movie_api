const { Router } = require('express')

const router = Router()

const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()


//IMPORTA AS FUNCS
const usersController = require('../controllers/users.controller')

//ROTAS
router.post('/', usersController.createUser)

router.get('/', usersController.readUser)

router.put('/:id', usersController.updateUser)

router.delete('/:id', usersController.deleteUser)


module.exports = router


/*
{
  "username": "",
  "password": ""
}
*/
