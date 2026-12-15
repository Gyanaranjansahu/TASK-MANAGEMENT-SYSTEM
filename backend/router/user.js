import express from "express"
import Logic from "../controller/Logic.js"
import authmiddleware from "../middleware/auth.js"
import upload from "../middleware/multer.js"
const businessRouter=express.Router()

businessRouter.post("/register",upload.single("profile"),Logic.register)
businessRouter.post("/login",Logic.login)
businessRouter.get("/getprofile",authmiddleware,Logic.Profile)
businessRouter.delete("/deleteProfile",authmiddleware,Logic.deleteProfile)
businessRouter.post("/logout",authmiddleware,Logic.Logout)
businessRouter.post("/createTask",authmiddleware,Logic.creatTask)
businessRouter.patch("/updateTask",authmiddleware,Logic.updateTask)
businessRouter.patch("/updateProfile",authmiddleware,upload.single("profile"),Logic.updateProfile)
businessRouter.delete("/removeTask",authmiddleware,Logic.deleteTask)
businessRouter.get("/getAllTask",authmiddleware,Logic.GetTask)
businessRouter.patch("/status",authmiddleware,Logic.updateAction)
businessRouter.get("/completedTask",authmiddleware,Logic.getAllSuccessTask)
export default businessRouter