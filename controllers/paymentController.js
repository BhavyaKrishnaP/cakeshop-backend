const stripe = require('stripe')(process.env.stripeKey)
const products = require('../models/productModel')
const orders = require("../models/orderModel")

// create stripe checkout session
exports.createCheckoutSession = async (req, res) => {
  try {
    const { productId, qty, address, phone } = req.body

    const product = await products.findById(productId)

    if (!product) {
      return res.status(404).json("Product not Found")
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: product.name,
              description: product.description,
              images: [product.image]
            },
            unit_amount: product.price * 100
          },
          quantity: qty
        }
      ],
      mode: "payment",

      success_url: "https://cakeshop-frontend.vercel.app/payment-success?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: "https://cakeshop-frontend.vercel.app/payment-error",

      metadata: {
        productId: product._id.toString(),
        qty: qty,
        category: product.category,
        isSpecial: product.isSpecial,
        address: address || "",
        phone: phone || "",
        userId: req.user.id
      }
    })

    res.status(200).json({ url: session.url })
  } catch (error) {
    console.error("Stripe Error:", error);
    res.status(500).json("Payment failed")
  }
}


exports.verifyPaymentAndCreateOrder = async (req, res) => {
  try {
    const { session_id } = req.query

    const session = await stripe.checkout.sessions.retrieve(session_id)

    if (session.payment_status !== "paid") {
      return res.status(400).json("Payment not completed")
    }

    const product = await products.findById(session.metadata.productId)

    const qty = Number(session.metadata.qty)
    const address = session.metadata.address
    const phone = session.metadata.phone
    const userId = session.metadata.userId

    const existing = await orders.findOne({ stripeSessionId: session_id })
    if (existing) {
      return res.json(existing)
    }

    const order = await orders.create({
      userId: session.metadata.userId || null,
      stripeSessionId: session_id,
      products: [
        {
          productId: product._id,
          name: product.name,
          image: product.image,
          price: product.price,
          qty: qty
        }
      ],
      totalAmount: product.price * qty,
      paymentStatus: "Paid",
      status: "Pending",
      address,
      phone
    })

    res.status(200).json(order)
  } catch (err) {
    console.error(err)
    res.status(500).json("Order creation failed")
  }
}