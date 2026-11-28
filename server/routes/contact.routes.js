
import express from "express";

import {
  create,
  list,
  read,
  update,
  remove,
  deleteAll
} from "../controllers/contact.controller.js";

import {
  authenticate,
  requireAdmin
} from "../middleware/auth.js";

const router = express.Router();

// Visitors can submit contact forms
router.post("/", create);

// Only Admin can view contact submissions
router.get("/", authenticate, requireAdmin, list);
router.get("/:contactId", authenticate, requireAdmin, read);

// Only Admin can manage contacts
router.put("/:contactId", authenticate, requireAdmin, update);
router.delete("/:contactId", authenticate, requireAdmin, remove);
router.delete("/", authenticate, requireAdmin, deleteAll);

export default router;
