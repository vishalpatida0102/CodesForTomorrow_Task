const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true
    },

    password:{
        type:String,
        required:true,
        minlength:6,
        maxlength:8,
   
    },

    refreshTokens:{
        type:String
    }

});


module.exports = mongoose.model('UserData', userSchema);