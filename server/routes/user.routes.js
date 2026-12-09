
import express from "express";

import {
  create,
  list,
  read,
  update,
  remove,
  deleteAll
} from "../controllers/user.controller.js";

import {
  authenticate,
  requireAdmin
} from "../middleware/auth.js";

const router = express.Router();

// Public registration only
router.post("/", create);

// Only authenticated administrators can manage users
router.get("/", authenticate, requireAdmin, list);
router.delete("/", authenticate, requireAdmin, deleteAll);

router.get("/:userId", authenticate, requireAdmin, read);
router.put("/:userId", authenticate, requireAdmin, update);
router.delete("/:userId", authenticate, requireAdmin, remove);

export default router;
