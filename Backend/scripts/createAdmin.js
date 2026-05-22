// backend/scripts/createAdmin.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
require("dotenv").config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    const adminExists = await User.findOne({ email: "admin@knowtica.com" });
    
    if (adminExists) {
      console.log("Admin user already exists");
      process.exit();
    }
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("admin123", salt);
    
    const admin = await User.create({
      name: "Admin User",
      email: "admin@knowtica.com",
      password: hashedPassword,
      isAdmin: true,
    });
    
    console.log("Admin user created successfully!");
    console.log("Email: admin@knowtica.com");
    console.log("Password: admin123");
    process.exit();
  } catch (error) {
    console.error("Error creating admin:", error);
    process.exit(1);
  }
};

createAdmin();