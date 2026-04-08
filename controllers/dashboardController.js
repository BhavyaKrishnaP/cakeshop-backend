const Product = require("../models/productModel")
const Testimonial = require("../models/testimonyModel")
const Order = require("../models/orderModel")

exports.getAdminDashboardStatusController = async(req,res)=>{
    try{
        const totalProducts = await Product.countDocuments()

        const completedOrders = await Order.find({status:"Approved"})
        const totalOrders = completedOrders.length
        const totalRevenue = completedOrders.reduce((sum,order)=>sum + order.totalAmount, 0)

        const approvedTestimonials = await Testimonial.countDocuments({approved:true})

        res.status(200).json({ totalProducts,totalOrders,totalRevenue,approvedTestimonials, orders: completedOrders })
    }catch(err){
         res.status(500).json({message:"Dashboard data failed",err})
    }
}