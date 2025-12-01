import jwt from "jsonwebtoken"
import {v2 as cloudinary} from "cloudinary"
import ProductModel from "../models/ProductModel.js";

export const login = (req,res)=>{
    try {
        const {email , password} = req.body;

    if(password === process.env.SELLER_PASSWORD && email === process.env.SELLER_EMAIL){
        const token = jwt.sign({email} , process.env.JWT_SECRET , {
            expiresIn : "14d"
        }) 
        return res.json({success : true , message : "Logged in" , token});
    }else{
        return res.json({success : false , message : "Invalid Credentials"})
    }
    } catch (error) {
        console.log(error);
        return res.json({success : false , message : error.message});
    }
}

export const logout = async (req,res)=>{
    try {
        return res.json({success : true , message : "Logged out"})
    } catch (error) {
        console.log(error);
        return res.json({success : false , message : error.message})
    }
}

export const addProduct = async(req,res)=>{
    try {
        let productData = JSON.parse(req.body.productData);
        const images = req.files;
        const imageUrl = await Promise.all(images.map(async(item)=>{
           let result = await cloudinary.uploader.upload(item.path , {resource_type : "image"});
           return result.secure_url;
        }));

        await ProductModel.create({
            ...productData,
           image : imageUrl
        });

        return res.json({success : true , message : "Product Added"})
    } catch (error) {
        console.log(error);
        return res.json({success : false , message : error.message});
    }
}

export const ProductList = async(req,res)=>{
    try {
        const products = await ProductModel.find({});
        return res.json({success : true , products})
    } catch (error) {
        console.log(error);
        return res.json({success : false , message : error.message});
    }
}

export const productById = async(req,res)=>{
    try {
        const {id} = req.body;
        const product = await ProductModel.findById(id);
        if(product){
            return res.json({success : true , product});
        }else{
            return res.json({success : true , message : "something is wrong with product id"})
        }
    } catch (error) {
        console.log(error);
        return res.json({success : false , message : error.message});
    }
}

export const changeStock = async(req,res)=>{
    try {
        const {id , inStock} = req.body;
        await ProductModel.findByIdAndUpdate(id , {inStock});
        res.json({success : true , message : "Stock Updated"});
    } catch (error) {
        console.log(error);
        return res.json({success : false , message : error.message});  
    }
}