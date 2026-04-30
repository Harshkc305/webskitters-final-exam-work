require("dotenv").config()
const express=require("express")
const dbcon=require("./app/config/dbcon")
const cors=require("cors")
const app=express();

dbcon()


app.use(cors({
    origin:"http://localhost:3000",
    credentials:true
}));

app.set("view engine","ejs");
app.set("views","views");

app.use(express.json())
app.use(express.urlencoded({extended:true}))

const apiRouter=require("./app/routers/apiRoute")
app.use("/api",apiRouter)

const apiDoctorRouter=require("./app/routers/ApiDoctorRoute")
app.use("/api",apiDoctorRouter)

const apiAppointmentRouter=require("./app/routers/ApiappointmentRoute")
app.use("/api",apiAppointmentRouter)


const PORT=process.env.PORT|| 3000;
app.listen(PORT,()=>{
    console.log(`server is running on port @http://localhost:${PORT}`)
})