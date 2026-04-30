const express = require("express")
const DoctorController = require("../controllers/DoctorController")
const ImageUpload=require("../helper/imageUpload")
const router = express.Router()
router.post("/createDoctor", ImageUpload.single("image"), DoctorController.createDoctor)
router.get("/getDoctor", DoctorController.getAllDoctor)

module.exports = router