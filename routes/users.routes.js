const { Router } = require('express')

const router = Router()

const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()



module.exports = router