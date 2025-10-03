import express from "express" ; 
import People from "../models/Person.js";

const router = express.Router()

router.post("/login" ,async (req,res)=>
{
  try {
    const {username,password} = req.body; 
    const user = await People.findOne({username}) ;
    if(!user) 
    {
      return res.json("invalid username password")
    }
    else{
      if(user.password===password)
      {
        return res.status(201).json("Login Successfull")
      }
      else{
        return res.json("invalid username password")
      }
    }
  } catch (error) {
    console.error(error) ; 
    res.status(500).json("error")
  }
  
})

export {router} ; 