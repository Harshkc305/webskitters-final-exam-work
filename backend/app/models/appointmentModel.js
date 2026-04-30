const mongoose = require("mongoose")

const appointmentSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    doctorId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Doctor",
        required:true
    },
    date:{
        type:String,
        required:true
    },
    time:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:["booked","cancelled"],
        default:"booked"
    }
},{
    timestamps:true, 
    versionKey:false
})

const AppointmentModel = mongoose.model("Appointment", appointmentSchema)
module.exports = AppointmentModel