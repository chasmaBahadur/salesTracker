const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, "email is required"],
    trim: true, //prevent accidental whitespace before lowercase.
    unique: true,
    lowercase: true,
    validate: {
      validator: validator.isEmail,
      message: "please provide valid email",
    },
  },
  password: {
    type: String,
    required: [true, "Please provide a password"],
    minLength: 8,
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user", // Or 'user' if you plan to have regular users later
  },
});

const User = mongoose.model("User", userSchema);

module.exports = User;
