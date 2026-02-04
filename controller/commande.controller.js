const { CreateCommandeService, commandeStatService, CommandeService, changeStatusService } = require("../services/commande.service")
const commandeControler = async (req,res)=>{
    try{
        const commandes = await CommandeService()
        return res.json({message:'commande', commandes}).status(200)
    }catch(err){
        console.log(err)
        return res.json({message:'ereur', err}).status(500)
    }
}
const createCommandeController = async (req, res) =>{
    if(!req.user){
        return res.json({message:'veuillez vous connecter'}).status(404)
    }
    if(!req.body){
        return res.json({message:'veuillez entrez les informations'}).status(404)
    }
    try{
        const {total,commandes} = req.body
        const commande = await CreateCommandeService(req.user.id, commandes, total)
        if(!commande){
            throw new Error("la commande n'a pas pu etre enregistré")
        }
        return res.json({
            message: 'votre commande a été enregistrer', commande
        }).status(201)
    }catch(err){
        console.log(err)
        return res.json({message:'ereur', err}).status(500)
    }
}
const changeStatusController = async (req,res)=>{
    try{
        const id = req.params.id
        const { status} = req.body
        const changeStatus = await changeStatusService(Number(id), status)
        return res.json({message:'commande', changeStatus}).status(200)
    }catch(err){
        console.log(err)
        return res.json({message:'ereur', err}).status(500)
    }
}
module.exports = {
    createCommandeController, commandeControler, changeStatusController
}