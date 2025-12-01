import express from "express"
import {login, logout } from "../controllers/Seller.js";
import sellerAuth from "../middlewares/sellerAuth.js";

const sellerRouter = express.Router();

sellerRouter.post("/login" , login);
sellerRouter.get("/logout" , logout);

export default sellerRouter