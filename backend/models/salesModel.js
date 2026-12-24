const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  productName: {
    type: String,
    required: [true, "Product name is required"],
    trim: true,
  },
  amount: {
    type: Number,
    required: [true, "Amount is required"],
    min: [0.01, "Amount must be greater than 0"],
  },
  quantity: {
    type: Number,
    required: [true, "Quantity is required"],
    min: [1, "Quantity must be a positive whole number"],
  },
  customer: {
    type: String,
    required: [true, "Customer is required"],
    trim: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  location: {
    type: String,
    required: [true, "Location is required"],
    trim: true,
  },
});

const Sales = mongoose.model("Sales", schema);

module.exports = Sales;
