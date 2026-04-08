const mongoose = require("mongoose")

const orderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    },
    address:{
        type: String
    },
    phone:{
        type:String
    },
    products: [{
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "products"
        },
        name: String,
        image: String,
        price: Number,
        qty: Number
    }],
    totalAmount: {
        type: Number,
        required: true
    },
    paymentStatus: {
        type: String,
        default: "Paid"
    },
    status: {
        type: String,
        default: "Pending"
    },
    stripeSessionId: {
        type: String,
        unique: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

const orders = mongoose.model("orders", orderSchema)
module.exports = orders