
import {  findApprovedReviews,  createReview, findAllReviews, approveReview, deleteReview } from "../utils/reviewDetails.js";

// Get approved reviews for homepage
export const getApprovedReviews = async (req, res) => {
    try {
        const result = await findApprovedReviews();
        console.log(`Approve review show: ${result}`);

        res.status(200).json({ success: true, message: "Approved reviews fetched successfully", data: result });

    } catch (error) {
        console.log(`The error is : ${error}`);
        res.status(500).json({ success: false, message: error.message });
    }
};


// Add new customer review
export const addReview = async (req, res) => {
    try {
        const { name, rating, comment } = req.body;

        if (!name || !rating || !comment) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const result = await createReview({ name, rating, comment, isApproved: false });
        console.log(`Create the Review in user: ${result}`);

        res.status(201).json({ success: true, message: "Review submitted successfully. Waiting for approval.", data: result });

    } catch (error) {
        console.log(`The error is: ${error}`);
        res.status(500).json({ success: false, message: error.message });
    }
};


// Get all reviews for admin
export const getAllReviews = async (req, res) => {
    try {
        const result = await findAllReviews();
        console.log(`All reviews: ${result}`);

        res.status(200).json({ success: true, message: "All reviews fetched successfully", data: result });

    } catch (error) {
        console.log(`The error is: ${error}`);
        res.status(500).json({ success: false, message: error.message });
    }
};


// Approve customer review
export const updateReviewApproval = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await approveReview(id);
        console.log(`Review approved: ${result}`);

        if (!result) {
            return res.status(404).json({ success: false, message: "Review not found" });
        }

        res.status(200).json({ success: true, message: "Review approved successfully", data: result });

    } catch (error) {
        console.log(`The error is: ${error}`);
        res.status(500).json({ success: false, message: error.message });
    }
};


// Delete customer review
export const removeReview = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await deleteReview(id);
        console.log(`Review deleted : ${result}`);

        if (!result) {
            return res.status(404).json({ success: false, message: "Review not found" });
        }

        res.status(200).json({ success: true, message: "Review deleted successfully", data: result });

    } catch (error) {
        console.log(`The error is: ${error}`);
        res.status(500).json({ success: false, message: error.message });
    }
};
