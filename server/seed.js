import bcrypt from "bcrypt";
import User from "./models/users.js";
import connectDB from "./db/connection.js"; // <- match your file

// ...existing code...
const register = async () => {
  try {
    connectDB();
    const hashedPassword = await bcrypt.hash("admin", 10);
    const newUser = new User({
      name: "admin",
      email: "admin@example.com",
      password: hashedPassword,
      address: "admin address",
      role: "admin",
    });
    await newUser.save();
    console.log("Admin user created successfully");
  } catch (error) {
    console.error("Error creating admin user:", error);
  }
};

register();
