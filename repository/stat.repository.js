const {prisma} = require('../lib/prisma')

const statRepository = async ()=>{
    try{
        const userStat = await prisma.user.count({
            where : {
                email : {
                    not: process.env.admin
                }
            }
        })
        const commandeCount = await prisma.commande.count()
        const revenu = await prisma.commande.aggregate({
            _sum : {
                total: true
            }
        })
        return {
            userCount : userStat,
            commandeCount: commandeCount,
            revenu: revenu._sum.total
        }
    }catch(err){
        console.log('repositories', err)
    }
}

module.exports = {
    statRepository
}