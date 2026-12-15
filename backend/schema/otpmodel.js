import mongoose from "mongoose";

const otpSchema=new mongoose.Schema({
    email:{
        type:String,
        required:[true,"email must be required"],
    },
    otp:{
        type:String,
        required:true,
    },
    expiresAt:{
        type:Date,
        required:true,
        expires:0
    },
   
}

,
 {
        timestamps:true
    }

)
const model=mongoose.model("otpModel",otpSchema)

export default model