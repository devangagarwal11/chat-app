import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import userRouter from "./routes/user.route.js"
import messageRouter from "./routes/message.route.js"
import cors from"cors"
import cookieParser from "cookie-parser"
import {app,io,server} from "./SocketIO/server.js"

// now we will use cloud version of mongo db by using mongodb atlas

dotenv.config()

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded())
app.use("/user",userRouter)
app.use("/message",messageRouter)

const port=process.env.PORT || 5000 ;
const URI= process.env.MONGODB_URI

try{
    mongoose.connect(URI)
    console.log("MONGODB connected")
}catch(error){
    console.log(error)
}


server.listen(port,()=>{
    console.log(`server started at port ${port}`)
})