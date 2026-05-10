import express from 'express';
import { Router } from 'express';
import jwt from 'jsonwebtoken'

import user from '../models/signupSchema.js';

const router = Router();

router.post('/', async (req, res) => {
    const { email, password } = req.body;
    const existingUser = await user.findOne({ email });


    if (!existingUser) {
        return res.status(404).json({ message: "user does not Exist!" });
    }
    try {
        const pass = existingUser.password;
        if (pass == password) {
            const token = jwt.sign(
                { email: existingUser.email, id: existingUser._id , role: existingUser.role},
                process.env.SECRET_KEY,
                { expiresIn: '1h' })
            return res.status(201).json(
                {
                    message: "Logged In",
                    jwtToken: token,
                    email: existingUser.email,
                    name: existingUser.name,
                    role: existingUser.role

                })
        }
        return res.status(404).json({ message: "Error! Verify your credencials." })
    } catch (error) {
        res.status(404).json({ message: "Error! Verify your credencials." })
    }

})


export default router;