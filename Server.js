const express =require("express");
// const signupRoutes=require("../Server/routes/SingupRoute")
const authRoutes=require("../Server/routes/AuthRoutes")
const blogcreateRoutes=require("../Server/routes/blogcreateRoutes")



var morgan = require('morgan')

const connectDB = require("./config/db");

const app=express();
require('dotenv').config()

const cors = require("cors");
connectDB()

const PORT =5000;

app.use(cors());
app.use("/upload", express.static("upload"));
app.use(express.json());
morgan('tiny')

// app.use("/api/signup",signupRoutes);
app.use("/api/auth",authRoutes);
// app.use("/api/blogcreate",blogcreateRoutes);
app.use("/api/blogcreate", blogcreateRoutes);








app.listen(PORT,()=>{
    console.log(`server running at http://localhost:${PORT}`);
    
});