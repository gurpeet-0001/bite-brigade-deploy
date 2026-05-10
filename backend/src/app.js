import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

import connection from './config/db.js';
import fooditems from './routes/fooditems.js';
import signup from './routes/signup.js'
import login from './routes/login.js';
import users from './routes/users.js'



const app = express();
dotenv.config();

//middleware
app.use(cors({origin: "http://localhost:5173"}));
app.use(express.json());

//links
app.use('/fooditem', fooditems);
app.use('/signup', signup);
app.use('/login', login);
app.use('/users', users)



connection().then(() => {
    app.listen(5001, (req, res) => {
        console.log('server running on port 5001');
    })
})