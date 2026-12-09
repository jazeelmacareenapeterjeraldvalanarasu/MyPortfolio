
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

// Register a new user
export const create = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required."
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters."
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        message: "An account with this email already exists."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: "user"
    });

    return res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      message: "User created successfully"
    });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(400).json({
      message: "User registration failed."
    });
  }
};

// Get all users
export const list = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ message: "Unable to retrieve users." });
  }
};

// Get one user
export const read = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json(user);
  } catch (error) {
    return res.status(400).json({ message: "Invalid user ID." });
  }
};

// Update a user
export const update = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const updates = {};

    if (name !== undefined) updates.name = name.trim();
    if (email !== undefined) updates.email = email.trim().toLowerCase();
    if (role !== undefined) updates.role = role;

    if (password) {
      if (password.length < 8) {
        return res.status(400).json({
          message: "Password must contain at least 8 characters."
        });
      }
      updates.password = await bcrypt.hash(password, 10);
    }

    const user = await User.findByIdAndUpdate(
      req.params.userId,
      updates,
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json({
      user,
      message: "User updated successfully."
    });
  } catch (error) {
    return res.status(400).json({ message: "Unable to update user." });
  }
};

// Delete one user
export const remove = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json({ message: "User deleted successfully." });
  } catch (error) {
    return res.status(400).json({ message: "Unable to delete user." });
  }
};

// Delete all users
export const deleteAll = async (req, res) => {
  try {
    const result = await User.deleteMany({});
    return res.status(200).json({
      message: "Users deleted successfully.",
      deletedCount: result.deletedCount
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to delete users." });
  }
};
