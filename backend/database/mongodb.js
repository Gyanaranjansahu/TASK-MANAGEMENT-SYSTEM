import mongoose from "mongoose";

export default async function connectDb() {
  try {
      console.log(process.env.MONGO_URL);
    await mongoose.connect(process.env.MONGO_URL);
    

    console.log("__________mongodb 🫙 connected _______");
  } catch (error) {
      console.error("❌ MongoDB connection failed:");
      console.error(error.message);
  }
}