import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
// Create a new user
export const create = async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const user = await User.create({
      ...req.body,
      password: hashedPassword
    });
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      created: user.created,
      updated: user.updated,
      message: "User created successfully"
    });
  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
};
// Get all users
export const list = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
// Get user by ID
export const read = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select("-password");
    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }
    res.json(user);
  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
};
// Update user by ID
export const update = async (req, res) => {
  try {
    const updateData = { ...req.body };

    // Hash password if it is being updated
    if (updateData.password) {
      updateData.password = await bcrypt.hash(
        updateData.password,
        10
      );
    }
    const user = await User.findByIdAndUpdate(
      req.params.userId,
      updateData,
      {
        returnDocument: "after",
        runValidators: true
      }
    ).select("-password");
    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }
    res.json(user);
  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
};
// Delete user by ID
export const remove = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }
    res.json({
      message: "User deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
};
// Delete all users
export const deleteAll = async (req, res) => {
  try {
    const result = await User.deleteMany({});

    res.json({
      message: "All users deleted successfully",
      deletedCount: result.deletedCount
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
