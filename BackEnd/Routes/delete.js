import express from "express" ; 
import People from "../models/Person.js";


const router = express.Router()

router.post("/delete" ,async (req,res)=>
{
  try {
    const{username ,password} = req.body
  const user = await People.findOne({username })
  if(!user)
  {
    return res.status(400).json("Invalid user or password")
  }
  else{
    if(password!=user.password)
    {
      return res.status(400).json("Invalid  password")
    }
    else{
      await People.deleteOne({username}) ; 
      return res.status(201).json("dleted")
    }
  }
  } catch (error) {
    console.log(error)
    return res.status(500).json("error")
  }
  
  
})

export {router} ; 