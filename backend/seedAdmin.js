require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/userModel");

const seedAdmin = async () => {
  try {
    if (
      !process.env.DATABASE ||
      !process.env.ADMIN_EMAIL ||
      !process.env.ADMIN_PASSWORD
    ) {
      throw new Error(
        "DATABASE, ADMIN_EMAIL, and ADMIN_PASSWORD are required",
      );
    }

    // 1. Connect to MongoDB
    await mongoose.connect(process.env.DATABASE);
    console.log("Connected to MongoDB...");

    // 2. Check if the admin already exists
    const existingAdmin = await User.findOne({
      email: process.env.ADMIN_EMAIL,
    });
    if (existingAdmin) {
      console.log("Admin account already exists. Exiting...");
      process.exit(0);
    }

    // 3. Hash the plain-text password from .env
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, salt);

    // 4. Create and save the admin user
    await User.create({
      email: process.env.ADMIN_EMAIL,
      password: hashedPassword,
      role: "admin",
    });

    console.log("Admin account created successfully!");
    process.exit(0); // Exit the script cleanly
  } catch (error) {
    console.error("Error seeding admin:", error);
    process.exit(1); // Exit with an error code
  }
};

seedAdmin();
