const {prisma} = require('../lib/prisma')
const getAllUserRpository = async()=>{
    try{
        const users = await prisma.user.findMany()
        users.forEach(user=>{
            delete user.motPasse
        })
        return users
    }catch(err){
        return err
    }
}
const saveUserRepository = async (user)=> {
    try{
        const result = await prisma.user.create({
            data:user
        })
        return result
    }catch(err){
        console.log('erreur au niveau du repository',(err))
        return err
    }
}

const getUserInfoRepository = async (email)=>{
    try{
        const user = await prisma.user.findUnique({
            where:{email:email}
        })
        return user
    }catch(err){
        console.log('erreur au niveau du repository',(err))
        return err
    }
}
module.exports = {saveUserRepository, getUserInfoRepository, getAllUserRpository}