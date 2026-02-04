const { statService } = require("../services/stat.service")

const statController = async (req, res)=>{
    try{
        const stat = await statService()
        return res.json({
            message:'stat',
            stat
        }).status(200)
    }catch(err){
        console.log("controller", err)
        return res.json({message:'err', err}).status(500)
    }
}
module.exports = {statController}