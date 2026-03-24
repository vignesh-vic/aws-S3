const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const bookSchema = new Schema({
  Name: String,
  author:String,
  imageUrl:String,
  key:String,
},
{timestamps:true},);

module.exports = mongoose.model("Book", bookSchema);
