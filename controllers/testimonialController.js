const testimonials = require("../models/testimonyModel")

// user - add testimonial
exports.addTestimonialController = async (req, res) => {
    try {
        const { name, email, message } = req.body
        if (!name || !email || !message) {
            return res.status(400).json("All fields are required")
        }
        const newTestimonial = new testimonials({
            name, email, message
        })
        await newTestimonial.save()
        res.status(201).json(newTestimonial)
    } catch (err) {
        res.status(500).json(err)
    }
}

// user - display approved testimonial for home page
exports.getApprovedTestimonialsController = async (req, res) => {
    try {

        const approvedTestimonials = await testimonials.find({ approved: true })
        res.status(200).json(approvedTestimonials)

    } catch (err) {
        res.status(500).json(err)
    }
}

// admin - get all testimonials
exports.getAllTestimonialsController = async (req, res) => {
    try {

        const allTestimonials = await testimonials.find()
        res.status(200).json(allTestimonials)

    } catch (err) {
        res.status(500).json(err)
    }
}

// admin - approve testimonial
exports.approveTestimonialController = async (req, res) => {
    try {
        const { id } = req.params
        const approvedTestimonial = await testimonials.findByIdAndUpdate(id, { approved: true }, { new: true })

        if (!approvedTestimonial) {
            return res.status(404).json("Testimonial not found")
        }
        res.status(200).json(approvedTestimonial)

    } catch (err) {
        res.status(500).json(err)
    }
}

// admin - delete testimonial
exports.deleteTestimonialController = async (req, res) => {
    try {
        await testimonials.findByIdAndDelete(req.params.id)
        res.status(200).json({message: "Testimonial rejected & deleted"})
    } catch (err) {
        res.status(500).json(err)
    }
}
