const express=require('express');
const { userRouter } = require('./routes/userRouter');
const authRouter=require('./routes/authRoutes')
const app=express();
const cookieParser=require('cookie-parser');
const logger = require('./utils/logger');
const errorRoute = require('./utils/errorRoutes');
app.use(logger);

app.use(express.json());


app.use(cookieParser());
app.use('/api/v1/auth',authRouter);

// serve uploaded files
app.use('/uploads', express.static('uploads'));
app.use(errorRoute)

module.exports=app;