import { Router } from "express";
import auth from "../middlewares/auth";
import allow from "../middlewares/allow";
import asyncHandler from "../middlewares/async";
import * as controller from "../controllers/doctor";

const router = Router();

router.get("/", asyncHandler(controller.getAllDoctors));
router.get("/:id", asyncHandler(controller.getDoctorById));
router.post("/", auth, allow("admin"), asyncHandler(controller.createDoctor));
router.put("/:id", auth, allow("admin"), asyncHandler(controller.updateDoctor));
router.delete(
  "/:id",
  auth,
  allow("admin"),
  asyncHandler(controller.deleteDoctor),
);

export default router;
