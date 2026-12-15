"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = exports.login = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const user_1 = __importDefault(require("../models/user"));
const validators_1 = require("../utils/validators");
const login = async (req, res) => {
    const result = (0, validators_1.validateLogin)(req.body);
    if (!result.success)
        return res.status(400).json({ errors: result.error.issues });
    const { email, password } = result.data;
    const user = await user_1.default.findOne({ email });
    const valid = user && (await bcrypt_1.default.compare(password, user.password));
    if (!valid)
        return res.status(401).json({ message: "Invalid email or password" });
    res.json({ token: user.generateAuthToken() });
};
exports.login = login;
const register = async (req, res) => {
    const result = (0, validators_1.validateRegister)(req.body);
    if (!result.success)
        return res.status(400).json({ errors: result.error.issues });
    const { name, email, password } = result.data;
    const hashed = await bcrypt_1.default.hash(password, 10);
    const user = await user_1.default.create({ name, email, password: hashed });
    res.status(201).json({
        token: user.generateAuthToken(),
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    });
};
exports.register = register;
