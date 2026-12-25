import mongoose from "mongoose";

const PrdouctSchema = new mongoose.Schema({

    // Basic Details
    name: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    brand: {
        type: String
    },

    category: {
        type: String,
        required: true
    },

    subcategory: {
        type: String,
        default: null
    },
    // Pricing
    price: {
        type: Number,
        required: true
    },

    discountPrice: {
        type: Number,
        default: 0
    },

    // Product Images
    images: [{
        type: String
    }],

    // Stock Details
    stock: {
        type: Number,
        required: true,
        default: 0
    },

    // Product Variants
    sizes: [{
        type: String
    }],

    colors: [{
        type: String
    }],
    // Trending Products
    isTrending: {
        type: Boolean,
        default: false
    },

    trendingRank: {
        type: Number,
        default: 0
    },

    // New Collection
    isNewArrival: {
        type: Boolean,
        default: false
    },

    // Collection Details
    collectionName: {
        type: String,
        default: null
    },

    // Additional Details
    material: {
        type: String
    },

    specifications: [{
        key: String,
        value: String
    }],

    // Product Status
    isActive: {
        type: Boolean,
        default: true
    },

    isFeatured: {
        type: Boolean,
        default: false
    },

    // Product Rating
    averageRating: {
        type: Number,
        default: 0
    },

    totalReviews: {
        type: Number,
        default: 0
    }

}, {
    timestamps: true
});

const product = mongoose.model("E-commerce", PrdouctSchema, "Products");

export default product;