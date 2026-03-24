const  mongoose = require('mongoose');
const  dotenv = require('dotenv');
const path = require('path');


dotenv.config();  

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/S3-crud");
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1); 
  }
};


module.exports = { connectDB }
