
import review from "../models/Review.js";

// Get approved reviews for homepage
const findApprovedReviews = async () => {
    const result = await review.find({
        isApproved: true
    })
    .sort({ createdAt: -1 })  //latest reviews
    .limit(8);

    return result;
};

// Create a new review
const createReview = async (reviewData) => {
    const result = await review.create(reviewData);
    return result;
};

// Get all reviews for admin
const findAllReviews = async () => {
    const result = await review.find()
        .sort({ createdAt: -1 });

    return result;
};

// Approve a review (admin) Update
const approveReview = async (id) => {
    const result = await review.findByIdAndUpdate(
        id,
        { isApproved: true },
        { new: true }  //Updated document return
    );

    return result;
};

// Delete a review
const deleteReview = async (id) => {
    const result = await review.findByIdAndDelete(id);
    return result;
};

export { findApprovedReviews,  createReview, findAllReviews, approveReview, deleteReview };
