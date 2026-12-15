const controller = require("../controllers/specialty");
const router = require("express").Router();
const auth = require("../middlewares/auth");
const allow = require("../middlewares/allow");
const asyncHandler = require("../middlewares/async");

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

module.exports = router;
