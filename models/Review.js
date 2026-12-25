
import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema({

    customerName: {
        type: String,
        required: true,
        trim: true
    },

    customerImage: {
        type: String,
        default: ""
    },

    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },

    comment: {
        type: String,
        required: true
    },

    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "E-commerce",
        required: true
    },

    productName: {
        type: String,
        required: true
    },

    isApproved: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
});

const review = mongoose.model("Review", ReviewSchema, "Reviews");

export default review;
