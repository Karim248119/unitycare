"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const async_1 = __importDefault(require("../middlewares/async"));
const auth_1 = require("../controllers/auth");
const router = express_1.default.Router();
//login
router.post(`/login`, (0, async_1.default)(auth_1.login));
//register
router.post(`/register`, (0, async_1.default)(auth_1.register));
exports.default = router;
