const products = require("../models/productModel")

// user - getAll products
exports.getAllProductsController = async(req,res)=>{
    const allproducts = await products.find()
    res.json(allproducts)
}

// Admin - add product
exports.addProductController = async(req,res)=>{
    try{
        const product = await products.create(req.body)
        res.status(200).json(product)
    }catch(err){
        console.error(err)
        res.status(500).json({message:"Failed to add product"})
    }
}

// Admin - Update product
exports.updateProductController = async(req,res)=>{
    try{
        const updateProduct = await products.findByIdAndUpdate(
            req.params.id, req.body,{new:true}
        )
        res.json(updateProduct)
    }catch(err){
        res.status(500).json(err)
    } 
}

// Admin - Delete product
exports.deleteProductController = async(req,res)=>{
    try{
         await products.findByIdAndDelete(req.params.id)
        res.json({message: "Product Deleted Successfully"})
    }catch(err){
        res.status(500).json(err)
    } 
}