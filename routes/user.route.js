const express = require('express')
const { userPost, login, getUsersController, countUserController } = require('../controller/user.controller')
const route = express.Router()
route.get('/', getUsersController)
route.post('/', userPost)
route.post('/login', login)
module.exports =  route