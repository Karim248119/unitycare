const controller = require("../controllers/user");
const router = require("express").Router();
const auth = require("../middlewares/auth");
const allow = require("../middlewares/allow");
const asyncHandler = require("../middlewares/async");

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

module.exports = router;
