const controller = require("../controllers/auth");
const router = require("express").Router();
const asyncHandler = require("../middlewares/async");

//login
router.post(`/login`, asyncHandler(controller.login));

//register
router.post(`/register`, asyncHandler(controller.register));

module.exports = router;
