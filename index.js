require("dotenv").config()
const express = require("express")
const cors = require("cors")
const route = require('./routes/routes')
require('./dbConnection')

const sweetsliceServer = express()

sweetsliceServer.use(cors())
sweetsliceServer.use(express.json())
sweetsliceServer.use(route)

const PORT = 4000

sweetsliceServer.listen(PORT, ()=>{
    console.log(`SweetSlice Server Started in ${PORT}`);
})

sweetsliceServer.get("/", (req,res)=>{
    res.status(200).send("<h1>SweetSlice Server Started!!!</h1>")
})