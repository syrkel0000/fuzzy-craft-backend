require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

async function seedAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const adminExists = await User.findOne({ email: "admin@fuzzcraft.com" });
    if (adminExists) {
      console.log("Admin already exists");
      process.exit(0);
    }

    const admin = new User({
      username: "admin",
      email: "admin@fuzzcraft.com",
      password: "Admin123",
      role: "admin",
    });

    await admin.save();
    console.log("Admin created: admin@fuzzcraft.com / Admin123");
    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

seedAdmin();
