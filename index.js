const express = require('express');

const connectDB = require('./configure/database');
require('dotenv').config();

const app= express();
app.use(express.json());


connectDB().then(()=>{
    console.log("Database connected successfully");
    app.listen(process.env.PORT || 3000,()=>{
        console.log(`Server is running on port ${process.env.PORT || 3000}`);
    })
}).catch((err)=>{
    console.log("Database connection failed", err);
});


const registerRoute=require('./router/registerUser');
const loginRoute=require('./router/login');
const refreshTokenRoute=require('./router/refreshToken');

app.use('/', registerRoute);
app.use('/', loginRoute);
app.use('/', refreshTokenRoute);


