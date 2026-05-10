import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoutes from "./routes/users.js";
import cors from "cors";
import authRoutes from "./routes/auth.js"; 

dotenv.config();

const app=express();
app.use(cors());
app.use(express.json());

app.use("/users",userRoutes);
app.use("/auth",authRoutes);

mongoose.connect(process.env.MONGO_URI)
     .then(()=>{
        console.log("MongoDb connected");
        app.listen(process.env.PORT,()=>{
            console.log(`Server running on http://localhost:${process.env.PORT}`);
        });

     })
     .catch((err)=>{
        console.error("Mongodb connection failed:",err);
     });
