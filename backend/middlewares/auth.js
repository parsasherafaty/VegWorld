import jwt from "jsonwebtoken"

const userAuth = async (req,res,next)=>{
    try {
        const {token} = req.headers;

        if(!token){
            return res.json({success : true , message : "Not Authorized"});
        }

        const tokenDecode = jwt.verify(token , process.env.JWT_SECRET);
        if(tokenDecode.id){
            if(req.method === "GET"){
                req.body = req.body || {}; // because router method is get otherwise this line is not necessary.
            }
            req.body.userId = tokenDecode.id;
        }else{
            return res.json({success : true , message : "Not Authorized"});
        }
        next();
    } catch (error) {
        console.log(error);
    }
}

export default userAuth 