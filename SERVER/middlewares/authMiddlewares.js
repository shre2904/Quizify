const jwt = require("jsonwebtoken");
require("dotenv").config();

// autthorization

const authMiddleware =  (req ,res, next) => {
    try {
        //extract jwt token 
         const authHeader = req.headers.authorization;
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(400).json({
                success:false,
                message:"token missing",
            });
        }
         const token = authHeader.split(" ")[1];
        //verify the token 
        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            console.log(decode);
            req.user= decode;
            next();
        } catch (error) {
            return res.status(401).json({
                success:false,
                message:'token is invalid ',
            });
        }
        

    } catch (error) {
         return res.status(501).json({
            success:false,
            message:'something went wrong , while verifying the token '
        });
    }
    
}

module.exports = authMiddleware;