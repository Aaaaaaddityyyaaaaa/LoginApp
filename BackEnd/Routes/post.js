import express from "express" ; 
import People from "../models/Person.js";

const router = express.Router()

router.post("/signup" , async (req,res)=>
{
  try{
    const{username , password}  = req.body
    const newUser = new People({username,password}) ;
    await newUser.save()
    res.status(201).json("posted")
  }
  catch(err)
  {
    console.error(err);
    if(err.code===11000)
    {
      return res.status(400).json(" User Exists try logging in")
    }
    if(err.name === "ValidationError")
    {
      return res.status(400).json("Invalid email string")
    }
    res.status(500).json("Error posting")
  }
  
})

export {router} ; 