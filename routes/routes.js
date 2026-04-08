const express = require("express")
const authMiddleware = require("../middlewares/authMiddleware")
const adminMiddleware = require("../middlewares/adminMiddleware")
const authController = require("../controllers/authController")
const productController = require("../controllers/productController")
const orderController = require("../controllers/orderController")
const testimonialController = require("../controllers/testimonialController")
const dashboardController = require("../controllers/dashboardController")
const paymentController = require("../controllers/paymentController")
const route = new express.Router()

// user auth
route.post("/register",authController.registerController)
route.post("/login",authController.loginController)

// user actions
route.get("/products",productController.getAllProductsController)
route.post("/view-product/:id",authMiddleware,orderController.placeOrderController)
route.post("/create-checkout-session",authMiddleware,paymentController.createCheckoutSession)
route.post("/create-order",authMiddleware,orderController.createOrderController)
route.get("/my-orders", authMiddleware, orderController.getUserOrdersController)
route.post("/testimonial",authMiddleware,testimonialController.addTestimonialController)
route.get("/testimonials/approved",testimonialController.getApprovedTestimonialsController)

// admin routes
route.post("/product",authMiddleware,adminMiddleware,productController.addProductController)
route.put("/product/:id",authMiddleware,adminMiddleware,productController.updateProductController)
route.delete("/product/:id",authMiddleware,adminMiddleware,productController.deleteProductController)
route.put("/order/:id",authMiddleware,adminMiddleware,orderController.approveOrderController)
route.get("/all-orders",authMiddleware,adminMiddleware,orderController.getAllOrdersController)
route.get("/verify-payment",authMiddleware,paymentController.verifyPaymentAndCreateOrder)
route.get("/all-testimonials",authMiddleware,adminMiddleware,testimonialController.getAllTestimonialsController)
route.put("/testimonial/approve/:id",authMiddleware,adminMiddleware,testimonialController.approveTestimonialController)
route.delete("/testimonial/:id",authMiddleware,adminMiddleware,testimonialController.deleteTestimonialController)

route.get("/dashboard-stats",authMiddleware,adminMiddleware,dashboardController.getAdminDashboardStatusController)

module.exports = route 