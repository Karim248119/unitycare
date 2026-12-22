import { Router } from "express";
import auth from "../middlewares/auth";
import allow from "../middlewares/allow";
import asyncHandler from "../middlewares/async";
import * as controller from "../controllers/appointment";

const router = Router();

router.get("/", asyncHandler(controller.getAllAppointments));
router.get("/:id", asyncHandler(controller.getAppointmentById));
router.post(
  "/",
  auth,
  allow("admin"),
  asyncHandler(controller.createAppointment),
);
router.put(
  "/:id",
  auth,
  allow("admin"),
  asyncHandler(controller.updateAppointment),
);
router.delete(
  "/:id",
  auth,
  allow("admin"),
  asyncHandler(controller.deleteAppointment),
);

export default router;