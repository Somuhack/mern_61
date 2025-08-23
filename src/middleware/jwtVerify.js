const jwt = require("jsonwebtoken");

const jwtVeryfy =(req,res,next)=>{
    const authtoken = req.headers?.authorization;
    if(!authtoken || !authtoken.startsWith("Bearer ")){
        return res.status(404).json({message:"Invalid Token"})
    }
    const token = authtoken.split(" ")[1];
    try {
        const decode = jwt.verify(token,process.env.JWT_SECRET)
        req.user = decode;
        next()
    } catch (error) {
        return res.status(401).json({message:"Unauthorized User"})
    }
}
module.exports=jwtVeryfy