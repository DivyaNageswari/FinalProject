/*const express=require('express');
const app=express();
require('dotenv').config();
const cors = require('cors');
app.use(cors());
app.use(express.json());
const adminRoutes=require('./Router/adminRoutes');
const userRoutes=require('./Router/userRoutes');
const {ConnectDB}=require('./utils/dbConnector');
ConnectDB();
app.use('/api/admin',adminRoutes);
app.use('/api/user',userRoutes);
app.listen(process.env.PORT,()=>{
    console.log(`App is running 
        ${process.env.DEV_URL}:${process.env.PORT}`)
})*/
const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();

app.use(
  cors({
    origin: "http://localhost:5173", // frontend port (Vite)
    methods: ["GET", "POST", "PUT", "DELETE","PATCH"],
    credentials: true,
  })
);

app.use(express.json());

const adminRoutes = require("./Router/adminRoutes");
const userRoutes = require("./Router/userRoutes");
const { ConnectDB } = require("./utils/dbConnector");

ConnectDB();

app.use("/api/admin", adminRoutes);
app.use("/api/user", userRoutes);

app.listen(process.env.PORT, () => {
  console.log(`✅ Server running on ${process.env.DEV_URL}:${process.env.PORT}`);
});
