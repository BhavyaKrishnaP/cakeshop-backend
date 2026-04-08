const users = require("../models/userModel")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

// Register
exports.registerController = async(req,res)=>{
    const { name,email,password,role } = req.body
    const hash = await bcrypt.hash(password,10)

    const user = await users.create({
        name,email,password: hash,role
    })
    res.json(user)
}

// Login
exports.loginController = async(req,res)=>{
    const { email,password } = req.body

    const user = await users.findOne({email})
    if(!user){
        return res.status(404).json("User not found")
    }

    const match = await bcrypt.compare(password, user.password)
    if(!match){
        return res.status(401).json("Wrong Password")
    }
    const token = jwt.sign({
        id: user._id, role: user.role
    },process.env.secretKey)

    res.json({token, role: user.role,user:{id:user._id,name:user.name,email:user.email}})
}