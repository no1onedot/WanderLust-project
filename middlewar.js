const Listing = require("./models/listing");
const Review = require("./models/reviews");

const { listingSchema, reviewSchema  } = require("./schema");

module.exports.isLoggedIn = (req,res,next)=>{
    if(!req.isAuthenticated()){

        req.session.redirecturl=req.originalUrl;
        console.log(req.originalUrl)
        req.flash("error", "you must be logged in to create listing");
        return res.redirect("/login")
    }
    next();
}
module.exports.saveRedirectedUrl=(req,res,next)=>{
    if(req.session.redirecturl){
        res.locals.redirect= req.session.redirecturl

    }
    next();
} 
module.exports.isOwner = async(req,res,next)=>{
  let {id} = req.params;
  let listings = await Listing.findById(id);
  if(!listings.owner._id.equals(res.locals.currUser._id)){
    req.flash("error","You are not the owner of this listing")
    return  res.redirect(`/listings/${id}`)
  }
  next();
}
module.exports.isReviewAuthor = async(req,res,next)=>{
  let {id,reviewId} = req.params;
  let review = await Review.findById(reviewId);
  if(!review.author._id.equals(res.locals.currUser._id)){
    req.flash("error","You are not the author of this review")
    return  res.redirect(`/listings/${id}`)
  }
  next();
}
module.exports.validateListing = (req,res,next)=>{
   if (!req.body.listing) {
    throw new ExpressError("Invalid listing data", 400);
  }

  const { error } = listingSchema.validate(req.body.listing);
  if (error) {
    const errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(errMsg, 400);
  } else {
    next();
  }

}
module.exports.validateReview = (req,res,next)=>{
    let {error} =reviewSchema.validate(req.body);
    
     if(error){
        let errMsg = error.details.map((el)=>el.message).join(",");
        throw new ExpressError(errMsg,404);
        
     }else{
        next();
     }

}