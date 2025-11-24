import mongoose from "mongoose";
import {config} from "dotenv"

//Env config
config();

//MONGODB connection

async function DBCONNECTION() {
    try{
         await mongoose.connect(process.env.MONGODB_ATLAS_URL);
           
        console.log("MongoDB connected Successfully!");
    }catch(error){
        console.error("MongoDB connection failed", error.message);
        process.exit(1);
    }
};


export default DBCONNECTION;



