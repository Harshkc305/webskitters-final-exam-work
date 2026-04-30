function AdminCheck(req,res,next){
    if(req.user.role!== "admin"){
        return res.status(400).json({
            message:"access denied admin only"
        })
    }
    next()
}
module.exports=AdminCheck;