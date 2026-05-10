import { Router } from 'express'
import {body , validationResult} from 'express-validator'

import user from '../models/signupSchema.js';

const router = Router();


router.post('/',
    [
        body('email').isEmail(),
        body('name').isLength({min:5}),
        body('password').isLength({min:8})

    ],
    async (req, res) => {
    //if error is not empty , then res will be sent , other wise funtion continues
    const errors = validationResult(req);
    if(!errors.isEmpty())(
         res.status(400).json({message : "Invalid Credentials!"})
    )
    try {
        const { name, email, password } = req.body;
        const existingUser = await user.findOne({email});
        if(existingUser){
           return res.status(400).json({message:"User already exist"});
        }
        const newUser = new user({ name: name, email: email, password: password });
        await newUser.save().then(()=>{
            console.log('user created!')
            res.status(201).json({message:"user Created"});
        })
    } catch (error) {
        console.log('error creating the user! :', error);
        res.status(404).json({message:"error signup"});
    }

})

export default router;