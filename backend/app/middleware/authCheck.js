const jwt=require("jsonwebtoken")
const User=require("../models/userModel")


async function AuthCheck(req,res,next){
    try{

        const token=req.headers.authorization || req.headers.Authorization;
        
        if(!token){
            return res.status(400).json({
                message:"token not found"
            })
        }
        
        const decoded=jwt.verify(token,process.env.JWT_SECRET);

        const user=await User.findById(decoded.user_id).select("-password")

        if(!user){
            return res.status(400).json({
             message:"user not found"
            })
        }

        req.user=user;
        next()

        
    }catch(error){
        return res.status(500).json({
            message:"internal server error"
        })
    }
}

module.exports=AuthCheck
