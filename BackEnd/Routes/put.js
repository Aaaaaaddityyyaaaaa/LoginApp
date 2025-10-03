import express from "express" ; 
import People from "../models/Person.js";


const router = express.Router()

router.put("/:username" ,async (req,res)=>
{
  try {
    
  const {username} = req.params
  const user = await People.findOne({username})
  if(!user)
  {
    res.status(400).json("no such user")
  }
  else
  {
    const{password} = req.body;
    user.password =password ;
    await user.save() ;  
    res.status(201).json("Password Updated")
  }
  } catch (error) {
    console.error(error) ;
    res.status(500).json("Error")
  }
  
})

export {router} ; 