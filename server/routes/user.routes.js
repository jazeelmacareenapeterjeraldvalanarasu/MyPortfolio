import express from "express";
import {
  create,
  list,
  read,
  update,
  remove,
  deleteAll
} from "../controllers/user.controller.js";
const router = express.Router();
router.route("/")
  .get(list)
  .post(create)
  .delete(deleteAll);
router.route("/:userId")
  .get(read)
  .put(update)
  .delete(remove);
export default router;
