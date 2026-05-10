import { Router } from "express";
const router = Router();

import users from "../models/signupSchema.js";

router.get('/', async (req,res)=>{
    const data = await users.find();
    res.send(data)
    
})

export default router;