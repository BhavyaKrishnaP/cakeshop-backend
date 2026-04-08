const jwt = require("jsonwebtoken")

const authMiddleware = (req,res,next)=>{
    console.log("inside authMiddleware");
    
const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json("No token")
  }

  // ✅ Extract token from "Bearer <token>"
  const token = authHeader.split(" ")[1]

  try {
    const decoded = jwt.verify(token, process.env.secretKey)
    req.user = decoded
    next()
  } catch (err) {
    console.error(err)
    res.status(401).json("Invalid token")
  }
}

module.exports = authMiddleware 