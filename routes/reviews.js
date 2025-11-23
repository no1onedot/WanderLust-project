const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isReviewAuthor , validateReview} = require("../middlewar.js");
const reviewConstroller = require("../controllers/reviews.js")





// Post review Route
router.post("/", isLoggedIn,validateReview,wrapAsync(reviewConstroller.postReview)) 

// delete review Route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewConstroller.deleteReview))
module.exports= router;