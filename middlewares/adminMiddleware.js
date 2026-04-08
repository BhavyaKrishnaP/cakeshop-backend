const jwt = require("jsonwebtoken")

const adminMiddleware = (req,res,next)=>{
    console.log("inside adminMiddleware");
    
    if(req.user.role !== "admin"){
        return res.status(403).json("Admin access only")
    }
    next()
}

module.exports = adminMiddleware 