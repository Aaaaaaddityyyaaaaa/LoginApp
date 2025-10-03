import { router as Get } from "./login.js";
import { router as Post } from "./post.js";
import { router as Put } from "./put.js";
import { router as Delete } from "./delete.js";
import express from "express" ; 
const router = express.Router(); 
router.use(Get)
router.use(Post)
router.use(Put)
router.use(Delete) 

export default router ; 