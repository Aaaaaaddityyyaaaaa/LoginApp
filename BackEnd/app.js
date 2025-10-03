import express, { json } from 'express' ; 
import router from './Routes/index.js';
import connectDB from './config/db.js';
import cors from "cors"
const app = express() ;

app.use(cors())
app.use(express.json()) ; 
app.use("/api/people" , router)

connectDB()
.then(()=>app.listen(5000))
.catch(console.error());


