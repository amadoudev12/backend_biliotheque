const express = require('express')
const { createCommandeController, commandeStatController, commandeControler, changeStatusController } = require('../controller/commande.controller')
const VerifyToken = require('../middleware/verifyToken')
const route = express.Router()
route.get('/', commandeControler)
route.patch('/:id',VerifyToken, changeStatusController)
route.post('/create-commande',VerifyToken, createCommandeController)

module.exports = route