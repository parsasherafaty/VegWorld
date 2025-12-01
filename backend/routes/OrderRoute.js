import express from "express"
import userAuth from "../middlewares/auth.js";
import { getAllOrders, placeOrderCOD } from "../controllers/OrderController.js";
import sellerAuth from "../middlewares/sellerAuth.js";

const OrderRouter = express.Router();

OrderRouter.post("/cod" , userAuth , placeOrderCOD);
OrderRouter.post("/user-orders" , userAuth , getAllOrders);
OrderRouter.post("/seller/see/all-orders" , sellerAuth , getAllOrders);

export default OrderRouter