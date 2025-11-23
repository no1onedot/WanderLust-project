const mongoose = require('mongoose');
const MON_URL = 'mongodb://127.0.0.1:27017/wanderlust';
const Listing = require('../models/listing');

const initData = require("./data")

main().then(()=>{
    console.log("Connecting to DB")
}).catch((err)=>{
    console.log(err);
});
async function main() {
    await mongoose.connect(MON_URL);
}
const initDB =  async ()=>{
    await Listing.deleteMany({})
   initData.data = initData.data.map((obj)=>({...obj , owner : '69145f0adb6d30e7672b8ede'}))
    await Listing.insertMany(initData.data);
    console.log("succesful")
}
initDB();