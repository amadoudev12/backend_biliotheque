const express = require('express')
const app = express()
const port = 5000
const cors = require('cors')
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use('/user',require('./routes/user.route'))
app.use('/commande',require('./routes/commande.route'))
app.use('/stat', require('./routes/stat.route'))
app.listen(port, ()=>console.log('server on'))