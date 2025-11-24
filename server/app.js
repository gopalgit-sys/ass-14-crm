import express from "express"
import { config } from "dotenv";
import cors from "cors";


import DBCONNECTION from "./config/db.config.js";
import customerRouter from "./views/customerRoutes.js";
import UserRouter from "./views/userRoutes.js";


//Env
config();

//App set up
const app = express();

app.use(express.json());

app.use(cors());

//Api end point
app.get("/",(req,res)=>{
    res.json("Welcome to Server!");
});

//Routes
app.use("/user", UserRouter);
app.use("/customer", customerRouter);

//Port no
const PORTNO = process.env.PORTNO || 5000;
//MongoDB connection
DBCONNECTION();

//Server running
app.listen(PORTNO,()=>{
    console.log(`Server is Running on Port ${PORTNO}`);
});

