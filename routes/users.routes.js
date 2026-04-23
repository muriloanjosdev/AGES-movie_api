const { Router } = require('express')

const router = Router()

//IMPORTA AS FUNCS
const usersController = require('../controllers/users.controller')

//IMPORTA OS MIDDLEWARES
const { validateUser } = require('../middlewares/validation.middleware')

//ROTAS
router.post('/', validateUser, usersController.createUser)

router.post('/login', validateUser, usersController.LoginUser)

router.get('/', usersController.readUser)

// router.put('/:id', validateUser, usersController.updateUser)

router.delete('/:id', usersController.deleteUser)


module.exports = router


/*
{
  "username": "",
  "password": ""
}
*/
