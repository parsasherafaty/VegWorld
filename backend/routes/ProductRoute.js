import express from "express"
import { upload } from "../configs/multer.js";
import sellerAuth from "../middlewares/sellerAuth.js";
import { addProduct, changeStock, productById, ProductList } from "../controllers/Seller.js";

const productRouter = express.Router();

productRouter.post("/add" , upload.array(["images"]) , addProduct);
productRouter.get("/list" , ProductList);
productRouter.get("/getting-single-product" , productById);
productRouter.post("/stock" , changeStock);


export default productRouter