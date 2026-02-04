const {saveUserRepository, getUserInfoRepository, getAllUserRpository, countUserRepository} = require('../repository/user.repository')
const User = require('../class/user')
const bcrypt = require('bcrypt')
const { use } = require('react')
const getAllUsersService = async ()=>{
    try{
        const users = await getAllUserRpository()
        return users
    }catch(err){
        console.log(err);
    }
}
const CreateUserService = async (nom, prenom, telephone, email, motPasse)=> {
    try{
        const motPassHash = await bcrypt.hash(motPasse, 10)
        const userPost = new User(nom, prenom, telephone, email, motPassHash)
        console.log(userPost)
        const result = await saveUserRepository(userPost)
        return result
    }catch(err){
        console.log('erreur au niveau du service',err);
        return err
    }
}

const loginService = async (email, motPasse) => {
    try {
        const user = await getUserInfoRepository(email);

        if (!user) {
            throw new Error('utilisateur non trouvé');
        }

        const motPassHash = await bcrypt.compare(motPasse, user.motPasse);
        if (!motPassHash) {
            throw new Error('mot de passe incorrect');
        }

        delete user.motPasse;
        return user;
    } catch (err) {
        console.log('erreur au niveau du service', err);
        throw err; // ← relancer l'erreur pour que le controller puisse la gérer
    }
}




module.exports = {CreateUserService, loginService, getAllUsersService}