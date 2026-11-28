
import express from "express";

import {
  create,
  list,
  read,
  update,
  remove,
  deleteAll
} from "../controllers/project.controller.js";

import {
  authenticate,
  requireAdmin
} from "../middleware/auth.js";

const router = express.Router();

// Anyone can view projects
router.route("/")
  .get(list);

// Only Admin can create or delete all projects
router.route("/")
  .post(authenticate, requireAdmin, create)
  .delete(authenticate, requireAdmin, deleteAll);

// Anyone can view an individual project
router.route("/:projectId")
  .get(read);

// Only Admin can update or delete projects
router.route("/:projectId")
  .put(authenticate, requireAdmin, update)
  .delete(authenticate, requireAdmin, remove);

export default router;
