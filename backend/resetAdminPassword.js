require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/userModel");

const resetAdminPassword = async () => {
  const database = process.env.DATABASE;
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const newPassword = process.env.ADMIN_PASSWORD;

  if (!database || !adminEmail || !newPassword) {
    throw new Error("DATABASE, ADMIN_EMAIL, and ADMIN_PASSWORD are required");
  }
  if (newPassword.length < 8) {
    throw new Error("ADMIN_PASSWORD must be at least 8 characters");
  }

  await mongoose.connect(database);

  try {
    const admin = await User.findOne({ email: adminEmail });
    if (!admin || admin.role !== "admin") {
      throw new Error("Admin account not found; no password was changed");
    }

    admin.password = await bcrypt.hash(newPassword, 10);
    await admin.save();
    console.log("Admin password updated successfully");
  } finally {
    await mongoose.disconnect();
  }
};

resetAdminPassword().catch((error) => {
  console.error("Admin password reset failed:", error.message);
  process.exitCode = 1;
});
