const Doctor=require("../models/doctorModel")
const cloudinary=require("../config/cloudunaryConfig")


class DoctorController{

    async createDoctor(req,res){
        try{
            let { name, specialization, fees, availableSlots } = req.body

            
            if (typeof availableSlots === "string") {
                availableSlots = JSON.parse(availableSlots)
            }

          
            fees = Number(fees)

            if(!name || !specialization || !fees || !availableSlots){
                return res.status(400).json({
                    message:"all field is required"
                })
            }

            const doctor = new Doctor({
                name,
                specialization,
                fees,
                availableSlots
            })

            const result = await doctor.save()

            return res.status(201).json({
                message:"doctor created successfully",
                data: result
            })

        }catch(error){
            console.log(error)
            return res.status(500).json({
                message:"internal server error"
            })
        }
    }

    async getAllDoctor(req,res){
        try{
            const doctor=await Doctor.find()


            return res.status(200).json({
                message:"all doctor list",
                total:doctor.length,
                data:doctor
            })

        }catch(error){
            console.log(error)
            return res.status(500).json({
                message:"internal server error"
            })
        }
    }


}

module.exports=new DoctorController()