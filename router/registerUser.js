const registerRoute=require('express').Router();
const UserData=require('../models/UserData');
const bcrypt=require('bcrypt');

registerRoute.post('/register',async(req,res)=>{

    const {username,password}=req.body;
    try{
        const existUser=await UserData.findOne({username});
        if(existUser){
            return res.status(400).json({message:"Username already exists"});
        }   
        const hashPassword=await bcrypt.hash(password,10);
        const newUser=new UserData({
            username,
            password:hashPassword
        });
        await newUser.save();
        res.status(201).json({message:"registered successfully"}); 
    }
    catch(err){
        
        res.status(500).json({message:"Internal server error"});
    }
});

module.exports=registerRoute;