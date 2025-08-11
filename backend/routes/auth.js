const express = require('express');
const jwt = require('jsonwebtoken');
const createError = require('http-errors');
const bcrypt = require('bcrypt')
const User = {};

const dotenv = require('dotenv');
dotenv.config();

const router = express.Router();


/* GET home page. */
router.post('/register', async (req, res, next) => {
        try{    
            const { email, password, phonenumber } = req.body;

            if (!email || !password || !phonenumber) return next(createError(400, 'Email, Phonenumber and password are required'));

            // const user = await User.findOne({ email });
            const user = await DB('users').where({ email }).first();

            if(user && user?.isActive) return next(createError(401, 'Account already active'));

            const salt = await bcrypt.genSalt(10);
            const hashed_pwd = await bcrypt.hash(password, salt);

            await DB('users').insert({
                email: email, password : hashed_pwd, phonenumber:phonenumber
            });


            const createdUser = await DB('users').where({ email }).first();
            

            // verify user detials from db

            const TokenUser = {
                id: createdUser.id,
                email: createdUser.email,
            }


            // const user = {name: username}

            const accessToken = await jwt.sign(TokenUser, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1h' });

            res.status(200).json({accessToken : accessToken});


        }
        catch(err){
            console.error(err);
            next(err);
        }
    }
);

router.post('/login', async (req, res, next) => {
        try{    
            const { email, password } = req.body;

            if (!email || !password) return next(createError(400, 'Email and password are required'));

            // const user = await User.findOne({ email });
            const user = await DB('users').where({ email }).first();

            if(!user || !user?.isActive) return next(createError(401, 'Account not active'));

            const isMatch = await bcrypt.compare(password, user.password);

            if (!isMatch) return next(createError(401, 'Invalid credentials'));

            

            // verify user detials from db

            const TokenUser = {
                id: user.id,
                email: user.email,
            }


            // const user = {name: username}

            const accessToken = await jwt.sign(TokenUser, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1h' });

            res.status(200).json({accessToken : accessToken});


        }
        catch(err){
            console.error(err);
            next(err);
        }
    }
);


module.exports = router;