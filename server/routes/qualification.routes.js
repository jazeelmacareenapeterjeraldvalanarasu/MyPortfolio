import express from "express";
import {
  create,
  list,
  read,
  update,
  remove,
  deleteAll
} from "../controllers/qualification.controller.js";
const router = express.Router();
router.route("/")
  .get(list)
  .post(create)
  .delete(deleteAll);
router.route("/:qualificationId")
  .get(read)
  .put(update)
  .delete(remove);
export default router;
