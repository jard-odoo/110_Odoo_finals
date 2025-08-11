const jwt = require('jsonwebtoken');
const createError = require('http-errors');

const dotenv = require('dotenv');
dotenv.config();



const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader?.split(' ')[1] || authHeader || null;

  if (!token) return next(createError(401, 'Token missing'));

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) return next(createError(403, 'Invalid token'));
    req.user = user;
    next();
  });
}

const redirectLogin = (err, req, res, next) => {
    if(req.user){
        return next();
    }
    else if(err.status == 401 && err.message == 'Token missing'){
        res.redirect('/login');
        return next(createError(401, 'Token missing'));
    }
    else{
        return next(err);
    }
}

module.exports = {
    authenticateToken,
    redirectLogin
}
