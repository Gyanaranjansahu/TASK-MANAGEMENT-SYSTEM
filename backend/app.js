
import dotenv from "dotenv/config"
import cors from "cors"
import express from "express"
import connectDb from "./database/mongodb.js"
import cookieParser from "cookie-parser"
import businessRouter from "./router/user.js"
import errorHandler from "./GlobalError.js"
const app=express()
app.use(cors(
  {
    origin:"http://localhost:5173"||process.env.FRONTEND,
    credentials:true
  }
))
app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({extended:true}))
await connectDb()

app.get("/",(req,res)=>{
  res.status(200).json({message:"server in good condition"})
})
app.use("/user",businessRouter)
app.use(errorHandler)
export default app