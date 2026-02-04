const { prisma } = require("../lib/prisma")

const createCommandeRepository = async (userId, commandes, total)=>{
    console.log(total)
        if (!Array.isArray(commandes) || commandes.length === 0) {
            throw new Error("Les commandes doivent être un tableau non vide.");
        } 
    try{
        const commandeCreate = await prisma.commande.create({
            data : {
                userId: userId, 
                total:total,
                date:new Date()
            }
        })

        for(let commande of commandes){
            console.log(commande.nomArticle)
            await prisma.ligneCommande.create({
                data : {
                    commandeId: commandeCreate.id,
                    prix: commande.prix,
                    nomArticle:commande.nomArticle,
                    quantite:commande.quantite
                }
            })
        }

        return commandeCreate
    }catch(err){
        console.log('repositorie',err)
    }
}

const commadesRepository = async ()=>{
    try{
        const commandes = await prisma.commande.findMany({
            include : {
                ligneCommande: true
            }
        })
        return commandes
    }catch(err){
        console.log('repositorie',err)
    }
}
const changeStatusRepository = async (commandeId, statusNext) => {
    try {
        const updatedCommande = await prisma.commande.update({
        where: {
            id: commandeId, 
        },
        data: {
            status: statusNext,
        },
        });

        return updatedCommande;
    } catch (err) {
        console.log('Repository error:', err);
        throw err; // tu peux relancer l'erreur pour la gérer plus haut
    }
};

module.exports = {
    createCommandeRepository,
    commadesRepository, 
    changeStatusRepository
}