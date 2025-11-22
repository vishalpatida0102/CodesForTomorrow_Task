const refreshToken=require('express').Router();
const jwt=require('jsonwebtoken');
const UserData=require('../models/UserData');
require('dotenv').config();


refreshToken.post('/refreshtoken',async(req,res)=>{

    try
    {
        const {refreshToken}=req.body;

        if(!refreshToken){
            return res.status(401).json({message:"Refresh Token not provided"});
        }

        const check=jwt.verify(refreshToken,process.env.REFRESH_SECRET);
        if(!check){
            return res.status(403).json({message:"Invalid Refresh Token"});
        }
        
        const user=await UserData.findById(check.id);
        if(!user || user.refreshTokens!==refreshToken){
            return res.status(403).json({message:"Invalid Refresh Token"});
        }   
        const newAccessToken=jwt.sign({id:user._id},process.env.JWT_SECRET || "vishal@123",{expiresIn:process.env.EXPIRES_IN || '60s'});

        res.status(200).json({accessToken:newAccessToken,expiresIn:process.env.EXPIRES_IN});
    }
    catch(err){
         
        res.status(500).json({message:"internal server error"});
    }
});

module.exports=refreshToken;