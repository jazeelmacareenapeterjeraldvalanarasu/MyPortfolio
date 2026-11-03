import express from "express";
import { authenticate } from "../middleware/auth.js";
const router = express.Router();
router.get("/", authenticate, (req, res) => {
  res.json({
    message: "Protected route accessed successfully",
    user: req.user
  });
});
export default router;