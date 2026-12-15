import { Router } from "express";
import * as controller from "../controllers/user";
import allow from "../middlewares/allow";
import asyncHandler from "../middlewares/async";
import auth from "../middlewares/auth";

const router = Router();

//getAll
router.get("/", auth, allow("admin"), asyncHandler(controller.getAllUsers));

//getById
router.get("/:id", auth, allow("admin"), asyncHandler(controller.getUserById));

//add
router.post("/", auth, allow("admin"), asyncHandler(controller.createUser));

//update
router.put(`/:id`, auth, allow("admin"), asyncHandler(controller.updateUser));

//delete
router.delete(
  `/:id`,
  auth,
  allow("admin"),
  asyncHandler(controller.deleteUser),
);

export default router;
