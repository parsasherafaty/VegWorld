import jwt from "jsonwebtoken"

const sellerAuth = async (req,res,next)=>{
    try {
        const {sellerToken} = req.cookie;
        if(!sellerToken){
            return res.json({success : false , message : "Not Authorized"});
        }
        const tokenDecode = jwt.verify(sellerToken , process.env.JWT_SECRET);
        if(tokenDecode.email === process.env.SELLER_EMAIL){
            next();
        }else{
            return res.json({success : true , message : "Not Authorized"});
        }
    } catch (error) {
        console.log(error)
    }
}

export default sellerAuth