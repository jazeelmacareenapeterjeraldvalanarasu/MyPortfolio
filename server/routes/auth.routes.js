import express from "express";
import { signin, signout } from "../controllers/auth.controller.js";
import { authenticate } from "../middleware/auth.js";
const router = express.Router();
router.post("/signin", signin);
router.post("/signout", authenticate, signout);
export default router;