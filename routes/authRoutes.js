const express=require('express');
const { register, login, getMe, logout, updateProfile } = require('../controllers/authController');
const { isAuthenticated } = require('../middlewares/auth');
const authRoutes=express.Router();
authRoutes.post('/register',register)
authRoutes.post('/login',login);
authRoutes.get('/getMe',isAuthenticated,getMe);
authRoutes.post('/logout',isAuthenticated,logout);
authRoutes.put('/profile',isAuthenticated,updateProfile)

module.exports=authRoutes;  