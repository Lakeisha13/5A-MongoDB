const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  productName: String,
  price: Number,
  category: String,
  stock: Number
});

module.exports = mongoose.model("Product", productSchema);