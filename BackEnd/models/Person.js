import mongoose from "mongoose";

const personSchema = new mongoose.Schema(
  {
    username :{
      type:String,
      unique: true,     
      index: true ,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      required:true
    },
    password :{
      type:String,
      required:true
    },  
  },{timestamps:true}
)
const People =mongoose.model("people",personSchema)

export default People ; 