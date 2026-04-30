const express = require("express")
const ApiController = require("../controllers/apiController")
const AuthCheck=require("../middleware/authCheck")
const AdminCheck=require("../middleware/adminCheck")
const router = express.Router()

router.post("/register", ApiController.Register)
router.post("/verify-email",ApiController.verifyEmail)
router.post("/login",ApiController.login)
router.get("/dashboard",AuthCheck,AdminCheck, ApiController.dashboard)

module.exports = router