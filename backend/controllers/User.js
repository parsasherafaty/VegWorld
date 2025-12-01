import UserModel from "../models/UserModel.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const createToken = (id)=>{
    return jwt.sign({id} ,process.env.JWT_SECRET , {expiresIn : "25d"});
} 

export const register = async (req,res)=>{
    try {
        const {name , email , password} = req.body;
        const existingUser = await UserModel.findOne({email});

        if(!name , !email , !password){
            return res.json({success : false , message : "User details is not correct"});
        }

        if(existingUser){
            return res.json({success : false , message : "User already exists"});
        }

        const hashedPassword = await bcrypt.hash(password , 10);

        const newUser = await UserModel.create({
            name,
            email,
            password : hashedPassword
        });

        const token = createToken(newUser._id);

        return res.json({success : true , user : {
            email : newUser.email,
            name : newUser.name,
            token
        }})
    } catch (error) {
        console.log(error);
        return res.json({success : false , message : error.message})
    }
}

export const login = async (req,res)=>{
    try {
        const {email,password} = req.body;
        if(!email , !password){
            return res.json({success : false , message : "User details is not correct"});
        }
        const user = await UserModel.findOne({email});
        if(!user){
            return res.json({success : false , message : "No user found with this email or password"});
        }
        const isMatch = await bcrypt.compare(password , user.password);
        if(!isMatch){
            return res.json({success : false , message : "Invalid password"});
        }
        const token = createToken(user._id);
        return res.json({success : true , user : {name : user.name , email :user.email , token}});
    } catch (error) {
        console.log(error);
        return res.json({success : false , message : error.message})
    }
}

export const isAuth = async (req,res)=>{
    try {
        const {userId} = req.body;
        const user = await UserModel.findById(userId).select("-password");
        return res.json({success : true , user})
    } catch (error) {
        console.log(error);
    }
}