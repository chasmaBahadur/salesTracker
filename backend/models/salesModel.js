const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  productName: String,
  amount: Number,
  quantity: Number,
  customer: String,
  date: Date,
  location: String,
});

const Sales = mongoose.model("Sales", schema);

module.exports = Sales;
