const express = require('express')
const { statController } = require('../controller/stat.controller')
const route = express.Router()

route.get('/', statController)
module.exports = route