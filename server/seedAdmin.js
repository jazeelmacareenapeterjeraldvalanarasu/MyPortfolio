
import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/user.model.js";

const createAdmin = async () => {
  try {
    const { MONGO_URI, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!MONGO_URI || !ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Missing required environment variables.");
    }

    if (ADMIN_PASSWORD.length < 8) {
      throw new Error("Admin password must contain at least 8 characters.");
    }

    await mongoose.connect(MONGO_URI);

    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

    const admin = await User.findOneAndUpdate(
      { email: ADMIN_EMAIL.toLowerCase().trim() },
      {
        $set: {
          name: ADMIN_NAME,
          email: ADMIN_EMAIL.toLowerCase().trim(),
          password: hashedPassword,
          role: "admin"
        }
      },
      {
        upsert: true,
        new: true,
        runValidators: true
      }
    );

    console.log("Admin account created successfully!");
    console.log("Admin email:", admin.email);
    console.log("Admin role:", admin.role);

  } catch (error) {
    console.error("Admin creation failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
