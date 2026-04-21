const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

// for signup controller 

const signup = async (req,res) => {
    
    try {
        //get all data 
        const {name , email , password , role} = req.body;
        // check user exist or not 
         const existingUser = await User.findOne({email});
        
         if(existingUser){
            return res.status(400).json({
                success: true,
                message: "user already exist ",
            });
         }
        //hashed password 
         let hashedPassword;
         try {
         hashedPassword = await bcrypt.hash(password ,10);


         } catch (error) {
            return res.status(500).json({
                success: false,
                message:"error is hashing password ",
            });
         }     
         
         //create user 
         const user = await User.create({ 
            name, email , password:hashedPassword , role
         })
          return res.status(200).json({
            success:true,
            message:'user created successfully',
         });
       
        } catch (error) {
        return res.status(500).json({
            success:false,
            message:'user cannot be registered , plz try again later ',
         });
    }
};

// controller for login 

const login = async (req, res) => {
    try {
        //fetch data 
        const {email,password} = req.body;
        //validate password
        if(!email || !password){
            return res.status(400).json({
                success:true,
                message:"plz fill all the details carefully ",
            });
    
        }
        //check user 
        let user = await User.findOne({email});

        if(!user){
            return res.status(401).json({
                success:false,
                message:'user not registered',
            });
        }
        const payload ={
            email : user.email,
            id :user._id,
            role:user.role,
        }

        if(await bcrypt.compare(password, user.password)){
            const token = jwt.sign(payload,
                                     process.env.JWT_SECRET,
                                    {
                                        expiresIn:"1h",
                                    }); 
                user = user.toObject();
                //stored in user 
                user.token = token;     
                // password hide
                user.password = undefined; 

                return res.status(200).json({
                    success: true,
                    message: "Login successful",
                    token,
                    role: user.role,
                    user,
                });
        }else{
                //password do not match 
                return res.status(403).json({
                    success:false,
                    message:"password incorrect",
                });
            }

        } catch (error) {
            console.log(error);
        return res.status(500).json({
            success:false,
            message:"login failure",
        });
    }
}
module.exports = {signup,login};