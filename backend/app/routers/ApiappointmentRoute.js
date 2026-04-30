const express = require("express")
const router = express.Router()
const AppointmentController = require("../controllers/apiAppointmentController")
const AuthCheck = require("../middleware/authCheck")

router.post("/book", AuthCheck, AppointmentController.bookAppointment)
router.put("/cancel/:id", AuthCheck, AppointmentController.cancelAppointment)

router.get("/my-bookings", AuthCheck, AppointmentController.getMyBookings);
module.exports = router