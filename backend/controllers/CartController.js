import UserModel from "../models/UserModel.js";


export const updateCart = async (req,res)=>{
    try {
        const {userId , cartItems} = req.body;
        await UserModel.findByIdAndUpdate(userId , {cartItems});
        res.json({success : true , message : "Cart updated"});
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message});
    }
}