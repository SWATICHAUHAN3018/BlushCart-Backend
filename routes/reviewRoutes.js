import express from "express";

import { getApprovedReviews,  addReview, getAllReviews, updateReviewApproval,  removeReview } from "../controllers/reviewController.js";

const router = express.Router();

// Customer Routes

// Get approved reviews
router.get("/approved", getApprovedReviews);

// Submit new review
router.post("/add", addReview);


// Admin Routes

// Get all reviews
router.get("/all", getAllReviews);

// Approve review
router.put("/approve/:id", updateReviewApproval);

// Delete review
router.delete("/delete/:id", removeReview);


export default router;
