const mongoose=require('mongoose');
require('dotenv').config();


const connectionDB=async()=>{
    await mongoose.connect(`${process.env.mongodb_url}/UserData`)
}

module.exports=connectionDB;