const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressErrors.js");
const { listingSchema, reviewSchema  } = require("../schema.js");

const {isLoggedIn ,isOwner , validateListing} = require("../middlewar.js")
const listingConstroller = require("../controllers/listings.js");
const multer  = require('multer')
 const {storage}= require("../CloudConfig.js")
 const upload = multer({storage})

 


//Index Route

router.get("/",wrapAsync(listingConstroller.index))
//Create New

router.get("/new",isLoggedIn,(req,res)=>{
    res.render("listings/new")
})
router.post(
  "/",
  isLoggedIn,
  upload.single("listing[image]"),
  validateListing,
  wrapAsync(listingConstroller.new)
);



//Edit rounte

router.get("/:id/edit",
    isLoggedIn,
    isOwner,
  
    wrapAsync(listingConstroller.editForm))


router.put("/:id",isLoggedIn,
       isOwner ,
      upload.single("listing[image]"),
      validateListing,
      wrapAsync(listingConstroller.editResponse))

//Delete Route

router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingConstroller.DestroyListing))
//Show Route

router.get("/:id",wrapAsync(listingConstroller.showListing))

module.exports= router;