const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main(){
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    // 1. Delete the single "My New Villa" and any others
    await Listing.deleteMany({}); 
    initData.data = initData.data.map((obj) => ({...obj, owner: "698d6b298ff26363b071d0f8"}));
    // 2. Insert all listings from data.js
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
}

// -----------------------------------------------------------------
// THE FIX: Call initDB() ONLY after the database is connected.
// -----------------------------------------------------------------
main()
  .then(() => {
    console.log("connected to DB");
    initDB(); 
  })
  .catch((err) =>{
    console.log(err);
  });