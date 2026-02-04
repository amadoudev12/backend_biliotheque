//import { CreateUser } from "../services/user.service"
const { use } = require('react')
const {CreateUserService, loginService, getAllUsersService} = require('../services/user.service')
const jwt = require('jsonwebtoken')
const ma_cle_secret = process.env.MA_CLE_SECRET

const getUsersController = async(req, res)=>{
    try{
        const users = await getAllUsersService()
        return res.json({message:'Utilisateurs',users}).status(200)
    }catch(err){
        return res.json({message:'errerur', err}).status(500)
    }
}

const userPost = async (req, res)=>{
    try{
        console.log(req.body)
        if(!req.body){
            return res.json({message:'veuillez entrez les informations'}).status(404)
        }
        const {nom, prenom, telephone, email, motPasse} = req.body
        const user = await CreateUserService(nom, prenom, telephone, email, motPasse)
        return res.json({message:'merci de nous rejoindre',user}).status(500)
    }catch(err){
        console.log(err)
        return res.json({message:'errerur', err}).status(500)
    }
}

const login = async(req,res)=>{
    try{
        if(!req.body){
            return res.json({message:'veuillez renseigner les informations'}).status(404)
        }
        let role = 'client'
        const {email, motPasse} = req.body
        const user = await loginService(email, motPasse)
        if(!user){
            return res.status(404).json({message:'veuillez renseigner les informations'})
        }
        if(user.email === process.env.admin){
            role = 'admin'
        }
        console.log(role)
        const token = jwt.sign({
            id:user.id,
            nom:user.nom,
            prenom:user.prenom,
            email:user.email,
            role:role
        }, ma_cle_secret, {expiresIn:'1d'})
        return res.json({message:`bienvenue a vous ${user.nom}`, token, user})
    }catch(err){
        console.log(err);
        if(err.message == 'mot de passe incorrect'){
            return res.json({message:'le mot de passe est incorrect'}).status(401)
        }
        if(err.message == 'utilisateur non trouvé'){
            return res.json({message:'votre email est incorect'}).status(401)
        }
        return res.json({message:'erreur serveur', err}).status(500)
    }
}

module.exports = {userPost, login, getUsersController}