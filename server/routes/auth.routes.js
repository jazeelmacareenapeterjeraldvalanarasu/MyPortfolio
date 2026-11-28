
import express from "express";

import {
  signup,
  signin,
  signout
} from "../controllers/auth.controller.js";

import { authenticate } from "../middleware/auth.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/signin", signin);
router.get("/signout", authenticate, signout);

export default router;
