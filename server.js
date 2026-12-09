import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import app from "./server/express.js";
import router from "./server/assets-router.js";
import contactRoutes from "./server/routes/contact.routes.js";
import projectRoutes from "./server/routes/project.routes.js";
import qualificationRoutes from "./server/routes/qualification.routes.js";
import userRoutes from "./server/routes/user.routes.js";
import authRoutes from "./server/routes/auth.routes.js";
import protectedRoutes from "./server/routes/protected.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Connect to MongoDB Atlas
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected successfully");
    console.log("Database:", mongoose.connection.name);

    const count = await mongoose.connection
      .collection("contacts")
      .countDocuments();

    console.log("Contacts directly in MongoDB:", count);
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });

// Asset routes
app.use("/src", router);

// API routes
app.use("/api/contacts", contactRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/qualifications", qualificationRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/protected", protectedRoutes);

// Serve React production build
const clientDistPath = path.join(__dirname, "client", "dist");

app.use(express.static(clientDistPath));

// Support React Router routes
app.use((req, res, next) => {
  if (req.method !== "GET" || req.path.startsWith("/api")) {
    return next();
  }

  res.sendFile(path.join(clientDistPath, "index.html"));
});

// Start server using Render's assigned port
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
