const express=require('express');
const { userRouter } = require('./routes/userRouter');
const authRoutes = require('./routes/authRoutes');
const app=express();
const cookieParser=require('cookie-parser');
app.use(express.json());
// If you expect form-urlencoded data too
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());
app.use('/api/v1/auth',authRoutes);

// serve uploaded files
app.use('/uploads', express.static('uploads'));
module.exports=app;