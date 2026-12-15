import { Router } from "express";
import * as controller from "../controllers/specialty";
import allow from "../middlewares/allow";
import asyncHandler from "../middlewares/async";
import auth from "../middlewares/auth";

const router = Router();

router.get("/", asyncHandler(controller.getAllSpecialties));
router.get("/:id", asyncHandler(controller.getSpecialtyById));
router.post(
  "/",
  auth,
  allow("admin"),
  asyncHandler(controller.createSpecialty),
);
router.put(
  "/:id",
  auth,
  allow("admin"),
  asyncHandler(controller.updateSpecialty),
);
router.delete(
  "/:id",
  auth,
  allow("admin"),
  asyncHandler(controller.deleteSpecialty),
);

export default router;
