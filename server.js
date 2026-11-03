import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import app from "./server/express.js";
import router from "./server/assets-router.js";
import contactRoutes from "./server/routes/contact.routes.js";
import projectRoutes from "./server/routes/project.routes.js";
import qualificationRoutes from "./server/routes/qualification.routes.js";
import userRoutes from "./server/routes/user.routes.js";
import authRoutes from "./server/routes/auth.routes.js";
import protectedRoutes from "./server/routes/protected.routes.js";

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
// Welcome route
app.use("/", (req, res) => {
  res.send("Welcome to User application");
});
// Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
export default app;
