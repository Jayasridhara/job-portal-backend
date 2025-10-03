
const bcrypt=require('bcrypt');
const sendEmail=require('../utils/email')
const jwt=require('jsonwebtoken');
const { JWT_SECRET, NODE_ENV } = require('../utils/config');
const User = require('../models/User');

const register=async (req,res)=>{
    try{
        const {name,email,password}=req.body;
        const existingUser=await User.find({email});
        if(existingUser.length>0){
            return res.status(400).json({
                message:'User already exists'
            })
        }
        //hash password
        const hashedPassword=await bcrypt.hash(password,10);
        //create a new user Object
        const newUser=new User({
            name,
            email,
            password:hashedPassword
        });
        //save user to database
       const savedUser=await newUser.save();

        if(!savedUser){
            return res.status(500).json({message:'Failed to regsiter user'})
        }
        //send email
        //await sendEmail(email, 'Welcome to Job Portal', `Hello ${name},\n\nWelcome to Job Portal! We're glad to have you on board.\n\nBest regards,\nJob Portal Team`);
        res.status(201).json({
              message:'User register successfully'
        })
    }
    catch(error){
        console.log("error",error)
        res.status(500).json({
            message:'Server error'
        })
    }
}

const login=async (req,res)=>{
 try{
    
       const {email,password}=req.body;
       const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'User does not exists' });
        }
        // compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }  
        const token=jwt.sign(
            {userId:user._id},
            JWT_SECRET,
            {expiresIn:'24h'}
        )
        // set the token 
        res.cookie('token', token, {
            httpOnly: true,
            secure: NODE_ENV === 'production',
            sameSite: NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 24 * 60 * 60 * 1000 // 24 hours
        });

        res.status(200).json({message:"login successfull"}) 
        
 }
 catch(error){
    console.log("NODE_ENV:", NODE_ENV);
     console.error("Login error:", error);
     res.status(500).json({ message: 'Server error' });
     
 }
}

const getMe = async (req, res) => {
    try {
        const userId = req.userId;

        const user = await User.findById(userId).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
}

const logout = async (req, res) => {
    try {
        res.clearCookie('token', {
            secure: NODE_ENV === 'production',
            sameSite: NODE_ENV === 'production' ? 'none' : 'lax'
        });

        res.status(200).json({ message: 'Logout successful' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
}
const updateProfile=async (req,res)=>{
        try{
            const userId=req.userId;
            const updates=req.body;
            delete updates.email;
            delete updates.password;
            delete updates.role;
            const user=await User.findByIdAndUpdate(userId,updates,{new:true}).select('-password');
            if(!user){
                return res.status(404).json({message:'User not found'})
            }
            res.status(200).json({message:'Profile updated successfully',user})
        }
        catch(error){
            res.status(500).json({message:'Server error'})

        }
}

module.exports={
    register,
    login,
    getMe,
    logout,
    updateProfile
}