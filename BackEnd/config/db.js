import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config()
export default async function connectDB()
{
  try {
    await mongoose.connect(process.env.MONGO_URI) ;
    console.log("connected") 
  } catch (error) 
  {
    console.error(err)
    process.exit(1) ;   
  }
}

