import express from "express"
import { isAuth, login, register } from "../controllers/User.js"
import userAuth from "../middlewares/auth.js";


const userRouter = express.Router()

userRouter.post("/register" , register);
userRouter.post("/login" , login);
userRouter.get("/is-auth" , userAuth , isAuth);


export default userRouter