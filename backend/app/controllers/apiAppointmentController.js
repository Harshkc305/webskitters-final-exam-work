const Appointment = require("../models/appointmentModel")
const Doctor = require("../models/doctorModel")

class AppointmentController {

    async bookAppointment(req, res) {
        try {
            const { doctorId, date, time } = req.body
            const userId = req.user._id  

            if (!doctorId || !date || !time) {
                return res.status(400).json({
                    message: "all fields are required"
                })
            }

            
            const doctor = await Doctor.findById(doctorId)
            if (!doctor) {
                return res.status(404).json({
                    message: "doctor not found"
                })
            }

           
            const slotExists = doctor.availableSlots.some(
                slot => slot.date === date && slot.time === time
            )

            if (!slotExists) {
                return res.status(400).json({
                    message: "slot not available"
                })
            }

          
            const alreadyBooked = await Appointment.findOne({
                doctorId,
                date,
                time,
                status: "booked"
            })

            if (alreadyBooked) {
                return res.status(400).json({
                    message: "slot already booked"
                })
            }

            const appointment = new Appointment({
                userId,
                doctorId,
                date,
                time
            })

            const result = await appointment.save()

            return res.status(201).json({
                message: "appointment booked successfully",
                data: result
            })

        } catch (error) {
            console.log(error)
            return res.status(500).json({
                message: "internal server error"
            })
        }
    }


        async cancelAppointment(req, res) {
        try {
            const { id } = req.params
            const userId = req.user._id

            const appointment = await Appointment.findById(id)

            if (!appointment) {
                return res.status(404).json({
                    message: "appointment not found"
                })
            }

            // 🔥 only owner can cancel
            if (appointment.userId.toString() !== userId.toString()) {
                return res.status(403).json({
                    message: "unauthorized"
                })
            }

            if (appointment.status === "cancelled") {
                return res.status(400).json({
                    message: "already cancelled"
                })
            }

            appointment.status = "cancelled"
            await appointment.save()

            return res.status(200).json({
                message: "appointment cancelled successfully"
            })

        } catch (error) {
            console.log(error)
            return res.status(500).json({
                message: "internal server error"
            })
        }
    }
    async getMyBookings(req, res) {
    try {
        const userId = req.user._id;

        const bookings = await Appointment.find({ userId })
            .populate("doctorId");

        return res.status(200).json({
            data: bookings
        });

    } catch (error) {
        return res.status(500).json({
            message: "internal server error"
        });
    }
}


}


module.exports=new AppointmentController()