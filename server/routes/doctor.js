const controller = require("../controllers/doctor");
const router = require("express").Router();
const auth = require("../middlewares/auth");
const allow = require("../middlewares/allow");
const asyncHandler = require("../middlewares/async");

router.get("/", asyncHandler(controller.getAllDoctors));
router.get("/:id", asyncHandler(controller.getDoctorById));
router.post(
  "/",
  auth,
  allow("admin"),
  asyncHandler(controller.createDoctor),
);
router.put(
  "/:id",
  auth,
  allow("admin"),
  asyncHandler(controller.updateDoctor),
);
router.delete(
  "/:id",
  auth,
  allow("admin"),
  asyncHandler(controller.deleteDoctor),
);

module.exports = router;