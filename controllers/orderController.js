const orders = require("../models/orderModel")

// user - place order
exports.placeOrderController = async(req,res)=>{
    try{

        const { products, address, phone } = req.body

        const totalAmount = products.reduce((sum,item)=>{
            return sum + (item.price * item.qty)
        },0)

        const order = await orders.create({
            userId:req.user.id,
            products,
            totalAmount,
            address,
            phone
        })

        res.status(200).json(order)

    }catch(err){
        res.status(500).json(err)
    }
}

// user - create order after payment
exports.createOrderController = async(req,res)=>{
    try{
        const { product, qty, address, phone } = req.body

        const order = await orders.create({
            userId: req.user.id,
            products: [
                {
                    productId: product._id,
                    name: product.name,
                    image: product.image,
                    price: product.price,
                    qty: qty
                }
            ],
            totalAmount: product.price,
            address, 
            phone
        })
        res.status(200).json(order)
    }catch (err) {
    res.status(500).json(err)
  }
}

// user - get my orders
exports.getUserOrdersController = async(req,res)=>{
    const myOrders = await orders.find({
        userId: req.user.id
    }).sort({createdAt: -1})
    res.json(myOrders)
}

// admin - approve order
exports.approveOrderController = async(req,res)=>{
    const order = await orders.findByIdAndUpdate(
        req.params.id,
        {status:"Approved"},
        {new:true}
    )
    res.json(order)
}

// admin - get all orders
exports.getAllOrdersController = async(req,res)=>{
    const allOrders = await orders.find().populate("userId","name email").sort({createdAt: -1})
    res.json(allOrders)
}