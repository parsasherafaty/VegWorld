import OrderModel from "../models/OrderModel.js";
import ProductModel from "../models/ProductModel.js";


export const placeOrderCOD = async (req,res)=>{
    try {
        const {userId , items } = req.body;

        if(!userId || items.length === 0){
            return res.json({success : false , message : "Invalid data"})
        }

        let amount = items.reduce(async(acc , item)=>{
            const product = await ProductModel.findById(item.product);
            return (await acc) + product.offerPrice * item.quantity
        } , 0)

        // add tax charge (2%)
        amount += Math.floor(amount * 0.02);

        await OrderModel.create({
            userId,
            items,
            amount,
            paymentType : "COD"
        });

        return res.json({seccess : true , message : "Order placed successfully"});
    } catch (error) {
        console.log(error);
        return res.json({success : false , message : error.message});  
    }
}

export const getUserOrder = async (req,res)=>{
    try {
        const {userId} = req.body;
        const orders = await OrderModel.find({
            userId,
            $or : [{paymentType : "COD" } , { isPaid : true}]
        }).populate("items.product").sort({createdAt : -1});
        res.json({success : true , orders})
    }catch{
        console.log(error);
        res.json({success : false , message : error.message});
    }
}

export const getAllOrders = async (req,res)=>{
    try {
        const orders = await OrderModel.find({
            $or : [{paymentType : "COD" } , { isPaid : true}]
        }).populate("items.product").sort({createdAt : -1});

    } catch (error) {
        
    }
}