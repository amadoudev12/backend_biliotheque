const { statRepository } = require("../repository/stat.repository")

const statService = async ()=>{
    try{
        return statRepository()
    }catch(err){
        console.log('service:',err)
    }
}

module.exports = {
    statService
}