import express from "express"
import "dotenv/config"
import cookieParser from "cookie-parser";
import cors from "cors"
import ConnectDb from "./configs/db.js";
import userRouter from "./routes/UserRoute.js";
import sellerRouter from "./routes/SellerRoute.js";
import ConnectCloudinary from "./configs/cloudinary.js";
import productRouter from "./routes/ProductRoute.js";
import cartRouter from "./routes/CartRoute.js";
import OrderRouter from "./routes/OrderRoute.js";

const app = express();
const port = process.env.PORT || 4000;
ConnectDb();
ConnectCloudinary();


const allowedOrigins = ["http://localhost:3000"];

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(cors({origin : allowedOrigins , credentials : true}));

app.get("/" , (req,res)=>{
    res.send("API is working");
})

app.use("/api/user" , userRouter);
app.use("/api/seller" , sellerRouter);
app.use("/api/product" , productRouter);
app.use("/api/cart" , cartRouter);
app.use("/api/order" , OrderRouter);


app.listen(port , ()=>{
    console.log(`server is running on port ${port}`)
})