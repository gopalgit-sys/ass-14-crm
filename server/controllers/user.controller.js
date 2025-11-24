import bcrypt from "bcrypt";
import user from "../models/usermodel.js";
import generateToken from "../services/tokenservice.js"


// user registration
export async function register(req,res,next) {
    try{
    const {name, email, password} = req.body;

        if(!name || !email || !password){
        return res.status(400).json({message:"All fields are required!"})
    };

    //User exits
    const UserFound = await user.findOne({ email });
    if (UserFound){
        return res.status(400).json({ message: "User already exists" });
    }
        
//Hash password
    const hashed = await bcrypt.hash(password, 10);

    //create new user
    const User = await user.create({
        name,
        email,
        password: hashed
    });
    res.status(201).json({message: "Register Successfully1", User});
}catch(error){
    next(error);
}
};


// user log in
export async function login(req,res,next){
    try{
    const {email, password} = req.body;

    if(!email || !password){
        return res.status(400).json({message:"All fields are required!"})
    }

//Find user
    const foundUser = await user.findOne({email});
    if(!foundUser){
        return res.status(404).json({message: "User not found"});
    }

//compare password
    const isMatch = await bcrypt.compare(password, foundUser.password);
    if(!isMatch){
        return res.status(400).json({message: "Wrong password"});
    }

// Generate JsonWebToken
    const token = generateToken(foundUser);
    res.status(200).json({
        message: "Log in successfully!", 
        token,
        id: foundUser._id
     });
    }catch(error){
        next(error);
    }
};



export default {register, login};


