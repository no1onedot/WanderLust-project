const Listing = require("../models/listing");
const ExpressError = require("../utils/ExpressErrors.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });



module.exports.index = async (req,res,next)=>{
    const listings =  await Listing.find({});
   
    res.render("listings/index.ejs",{listings})
}
module.exports.new = async (req,res,next)=>{
  let response = await geocodingClient
  .forwardGeocode({
    query: req.body.listing.location,
    limit: 1,
  })
  .send();


    let url = req.file.path;
    let filename = req.file.filename;
  
  
     const tempListings = req.body.listing;
    const newListings = new Listing(tempListings);
    newListings.owner = req.user._id;
    newListings.image = {filename,url}
   newListings.geometry= response.body.features[0].geometry
  
   let savedListing =  await newListings.save();
   console.log(savedListing)
   req.flash( "success", "New listing Created!")

   res.redirect("/listings")
 
}
module.exports.editForm =async (req,res,next)=>{
    let {id} = req.params;
    let listings = await Listing.findById(id);
      if(!listings){
      req.flash("error","listing you request does not exist")
   return   res.redirect("/listings")
    }
    let originalImageUrl = listings.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/h_100,w_250");
    res.render("listings/edit.ejs",{listings , originalImageUrl})
}
module.exports.editResponse = async (req,res,next)=>{
       
               let {id} = req.params;
    const tempListings = req.body.listing;
   const editListing= await Listing.findByIdAndUpdate(id,tempListings);
   if( typeof req.file!="undefined"){
      let url = req.file.path;
    let filename = req.file.filename;
     editListing.image = {filename,url}
    await editListing.save();
   }
    req.flash("success","Listing is Edited")
    res.redirect(`/listings/${id}`)
        
}
module.exports.DestroyListing = async (req,res,next)=>{
    let {id} = req.params;
    await Listing.findOneAndDelete({_id : id});
    req.flash("success","Listing deleted")
    res.redirect("/listings")
   
}
module.exports.showListing = async (req,res,next)=>{
    let {id} = req.params;
    
    let listings = await Listing.findById(id).populate( 
      {
        path : "reviews",
       populate : {
        path : "author"
       }
      }
    ).populate("owner");
    
    if(!listings){
      req.flash("error","listing you request does not exist")
   return   res.redirect("/listings")
    }
       
  
    res.render("listings/show.ejs",{listings})

}