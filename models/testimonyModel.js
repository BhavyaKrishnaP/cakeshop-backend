const mongoose = require("mongoose")

const testimonialSchema = new mongoose.Schema({
    name : {
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true
    },
    message : {
        type: String,
        required: true
    },
    approved:{
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

const testimonials = mongoose.model("testimonials",testimonialSchema)
module.exports = testimonials 