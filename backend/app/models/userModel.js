const mongoose=require("mongoose")

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true
    },
    role:{
        type:String,
        enum:["admin","user"],
        default:"user" 
    },
    is_verified:{
        type:Boolean,
        default:false
    },
    
},{
    timestamps:true,
    versionKey:false
})
const userModel=mongoose.model("admin",userSchema)
module.exports=userModel