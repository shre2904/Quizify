 const isTeacher = (req,res,next) => {
    try {
       if(req.user.role !== "teacher"){
            return res.status(401).json({
                success:false,
                message:'This is a protected route for Admin',
            });
         } 
         next();

    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'User role is not matching',
        });
    }

}

module.exports = isTeacher ;