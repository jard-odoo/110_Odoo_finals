var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var productRouter = require('./routes/product');
var authRouter = require('./routes/auth');
const orderRouter = require('./routes/order');

const createDBConnection = require('./DBUtils/setupDB');
const createAllTables = require('./DBUtils/createAllTables')

const { authenticateToken, redirectLogin } = require('./utils/auth_utils');

var app = express();

app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:4000'],
  credentials: true
}))
// MongoDB connection with improved error handling
const connectDB = async () => {
  try {
    // const client = createClient();
    createDBConnection();
    await createAllTables();
    console.log(`Postgres connected!`);
    return true;
  } catch (err) {
    console.error('Postgres connection error:', err);
    return false;
  }
};

// Initialize database connection
let dbConnected = false;
connectDB().then((connected) => {
  dbConnected = connected;
});

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/auth', authRouter);

app.use(authenticateToken);


app.use('/', indexRouter);
app.use('/product', productRouter);
app.use('/order', orderRouter);
app.use('/users', usersRouter);


// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.json({statue:'error'});
});

module.exports = app;
