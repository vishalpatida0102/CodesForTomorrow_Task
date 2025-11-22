const loginRouter=require('express').Router();
const UserData=require('../models/UserData');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

loginRouter.post('/login',async(req,res)=>{

    const {username,password}=req.body;

    try{
        const user=await UserData.findOne({username});
        if(!user){
            return  res.status(400).json({message:"Invalid username or password"});
        }

        const isPasswordValid=await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
            return res.status(400).json({message:"Invalid username or password"});
        }
        const accessToken=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:process.env.EXPIRES_IN});
        const refreshToken=jwt.sign({id:user._id},process.env.REFRESH_SECRET,{expiresIn: process.env.REFRESH_EXPIRES_IN});

        user.refreshTokens=refreshToken;
        await user.save();  
        res.status(200).json({accessToken,refreshToken,expiresIn:process.env.EXPIRES_IN || '60s', message:"Login successful"});   



    }
    catch(err){
         
        res.status(500).json({message:"Internal server error"});
    }
});

module.exports=loginRouter;
