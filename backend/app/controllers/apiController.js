const Admin=require("../models/userModel")
const jwt=require("jsonwebtoken")
const bcrypt=require("bcryptjs")
const sendEmailVerificationOTP=require("../helper/sendEmail")
const EmailVerifyModule=require("../models/otpModule")
const cloudinary=require("../config/cloudunaryConfig")



class ApiController{
    async Register(req,res){
        try{
            const{name,email,password}=req.body
            const existingUser=await Admin.findOne({email})
            if(existingUser){
                return res.status(400).json({
                    message:"user already exjist"
                })
            }
            const userdata=new Admin({
                name,
                email,
                password:await bcrypt.hash(password,10)

            })
            const result=await userdata.save()

            sendEmailVerificationOTP(req,result)

            if(result){
                return res.status(200).json({
                    message:"user register successfully",
                    data:result
                })
            }else{
                return res.status(400).json({
                    message:"internal server error"
                })
            }

        }catch(error){
            console.log("REGISTER ERROR:", error)
            return res.status(500).json({
                message:"internal server error"
            })
        }
    }

    async verifyEmail(req,res){
        try{
            const {email,otp}=req.body;
            if(!email||!otp){
                return res.status(400).json({
                    state:false,
                    message:"all field is required"
                })
            }

            const existinguser=await Admin.findOne({email})

            if(!existinguser){
                return res.status(400).json({
                    message:"user not found, please register first"
                })
            }

           

            const emailVerification=await EmailVerifyModule.findOne({
                userId:existinguser._id,
                otp
            });

            if(!emailVerification){
                await sendEmailVerificationOTP(req, existinguser)
                return res.status(400).json({
                    status:false,
                    message:"invalid otp, new otp sent to email"
                })
            }

             // check if otp is expired
            const currentTime=new Date();
            // 15*60*1000=15 minutes in milliseconds
            const ExpirationTime=new Date(emailVerification.createdAt.getTime()+15*60*1000);
            if(currentTime>ExpirationTime){
                await sendEmailVerificationOTP(req,existinguser);
                return res.status(400).json({
                    status:"fail",
                    message:"otp expire, new otp send to your email"
                })
            }


            // otp is valid  or not expire, mark email as verified

            existinguser.is_verified=true;
            await existinguser.save()

            // delete otp record from db

            await EmailVerifyModule.deleteMany({userId:existinguser._id});
            return res.status(200).json({
                status:true,
                message:"email verifyed successfully, your can now login"
            })


        }catch(error){
            console.log(error.message),
            res.status(500).json({
                message:"unable to verify this email try again later"
            })
        }
    }

    async login(req,res){
        try{
            const {email,password}=req.body;

            if(!email||!password){
                return res.status(400).json({
                    message:"all field is required"
                })
            }

            const user=await Admin.findOne({email})

            if(!user){
                return res.status(400).json({
                    message:"user doesnot exjist"
                })
            }
            if(!user.is_verified){
                sendEmailVerificationOTP(req,user)
                return res.status(400).json({
                    message:"email not verify please verify first"
                })
            }

            const ismatch=await bcrypt.compare(password,user.password)
            if(!ismatch){
                return res.status(400).json({
                    message:"incorrect password"
                })
            }

            const token=jwt.sign(
                {
                    user_id:user._id,
                    name:user.name,
                    email:user.email
                },
                process.env.JWT_SECRET,
                {expiresIn:"2h"}
            )

           return res.status(200).json({
            message:"login successful",
            token:token,
            user:{
                _id:user._id,
                name:user.name,
                email:user.email
            }
           })

        }catch(error){
            return res.status(500).json({
                message:"internal server error"
            })
        }
    }

    async dashboard(req,res){
        try{
             return res.status(200).json({
            message:"welcome to dashboard"
        })

        }catch(error){
             return res.status(500).json({
            message:"internal server error"
        })
        }
    }

}
module.exports=new ApiController()