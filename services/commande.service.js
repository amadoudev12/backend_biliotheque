const { createCommandeRepository, commadesRepository, changeStatusRepository } = require("../repository/commande.repository")

const CreateCommandeService = async (userId, commandes, total)=>{
    try {
        return await createCommandeRepository(userId, commandes, total)
    }catch(err){
        console.log('service',err)
        return err
    }
}
const CommandeService =  async ()=>{
    try{
        return commadesRepository()
    }catch(err){
        console.log('service',err)
        return err
    }
}
const changeStatusService = async(commandeId, nexStatus)=>{
    try{
        return changeStatusRepository(commandeId, nexStatus)
    }catch(err){
        console.log('service',err)
        return err
    }
}
module.exports = {
    CreateCommandeService, CommandeService, changeStatusService
}