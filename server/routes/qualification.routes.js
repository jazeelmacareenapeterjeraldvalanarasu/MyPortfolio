
import express from "express";

import {
  create,
  list,
  read,
  update,
  remove,
  deleteAll
} from "../controllers/qualification.controller.js";

import {
  authenticate,
  requireAdmin
} from "../middleware/auth.js";

const router = express.Router();

// Anyone can view qualifications
router.route("/")
  .get(list);

// Only Admin can create or delete all qualifications
router.route("/")
  .post(authenticate, requireAdmin, create)
  .delete(authenticate, requireAdmin, deleteAll);

// Anyone can view an individual qualification
router.route("/:qualificationId")
  .get(read);

// Only Admin can update or delete qualifications
router.route("/:qualificationId")
  .put(authenticate, requireAdmin, update)
  .delete(authenticate, requireAdmin, remove);

export default router;
