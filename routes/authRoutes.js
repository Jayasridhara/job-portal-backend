const express=require('express');
const { register, login, getMe, logout, updateProfile } = require('../controllers/authController');
const { isAuthenticated } = require('../middlewares/auth');
const upload = require('../middlewares/upload');
const User = require('../models/User');
const authRoutes=express.Router();

authRoutes.post('/register',register)
authRoutes.post('/login',login);
authRoutes.get('/getMe',isAuthenticated,getMe);
authRoutes.post('/logout',isAuthenticated,logout);
authRoutes.put('/profile',isAuthenticated,updateProfile)

// File upload routes
authRoutes.post('/upload/profile-picture', isAuthenticated, upload.single('profilePicture'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'No file uploaded' });
        }

        const user = await User.findByIdAndUpdate(req.userId, { profilePicture: req.file.path }, { new: true }).select('-password');

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        res.json({ message: 'Profile picture uploaded successfully', user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});
module.exports=authRoutes;  
