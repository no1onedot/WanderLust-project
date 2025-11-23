const mongoose = require('mongoose');
const Review = require("./reviews")

const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title :{
        type : String,
        required : true
    },
    description : String,
   image: {
    filename: {
      type: String,
      default: 'listingimage'
    },
    url: {
      type: String,
      default:
        'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?cs=srgb&dl=dug-out-pool-hotel-pool-1134176.jpg&fm=jpg',
      set: v =>
        v === ' '
          ? 'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?cs=srgb&dl=dug-out-pool-hotel-pool-1134176.jpg&fm=jpg'
          : v
    }
  },
    price : Number,
    location : String,
    country : String,
    reviews : [
      {
        type : Schema.Types.ObjectId,
        ref : "Review"
      }
    ],
    owner : 
      {
         type : Schema.Types.ObjectId,
       ref : "User" 
      },
      geometry: {
  type: {
    type: String,            // Don't do `{ location: { type: String } }`
    enum: ['Point'],         // 'location.type' must be 'Point'
    required: true
  },
  coordinates: {
    type: [Number],
    required: true
  }
}

    
})

listingSchema.post("findOneAndDelete",async(listing)=>{
  if(listing){
    await Review.deleteMany({_id : {
      $in : listing.reviews
    }})
  }
})

const Listing = mongoose.model("Listing",listingSchema);

module.exports = Listing;