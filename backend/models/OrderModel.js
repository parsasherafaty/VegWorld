import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    userId : {type : String , required : true , ref : "User"},
    items : [{
        product : {type : String , required : true , ref : "product"},
        quantity : {type : Number , required : true}
    }],
    amount : {type : Number , required : true},
    status : {type : String , required : false},
    paymentType : {type : String , required : true},
    isPaid : {type : Boolean , default : false}
} , {timestamps : true})

const OrderModel = mongoose.models.order || mongoose.model("order" , orderSchema);


export default OrderModel