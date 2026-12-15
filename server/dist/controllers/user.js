"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.createUser = exports.getUserById = exports.getAllUsers = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const user_1 = __importDefault(require("../models/user"));
const doctor_1 = __importDefault(require("../models/doctor"));
const validators_1 = require("../utils/validators");
const getAllUsers = async (req, res) => {
    const users = await user_1.default.find().select("-password");
    res.json(users);
};
exports.getAllUsers = getAllUsers;
const getUserById = async (req, res) => {
    const user = await user_1.default.findById(req.params.id).select("-password");
    if (!user)
        return res.status(404).json({ message: "User not found" });
    res.json(user);
};
exports.getUserById = getUserById;
const createUser = async (req, res) => {
    const result = (0, validators_1.validateCreateUser)(req.body);
    if (!result.success)
        return res.status(400).json({ errors: result.error.issues });
    const { name, email, password, role } = result.data;
    const hashed = await bcrypt_1.default.hash(password, 10);
    const user = await user_1.default.create({ name, email, password: hashed, role });
    res.status(201).json({
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
    });
};
exports.createUser = createUser;
const updateUser = async (req, res) => {
    const result = (0, validators_1.validateUpdateUser)(req.body);
    if (!result.success)
        return res.status(400).json({ errors: result.error.issues });
    const data = { ...result.data };
    if (data.password)
        data.password = await bcrypt_1.default.hash(data.password, 10);
    const user = await user_1.default
        .findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true })
        .select("-password");
    if (!user)
        return res.status(404).json({ message: "User not found" });
    res.json(user);
};
exports.updateUser = updateUser;
const deleteUser = async (req, res) => {
    const { id } = req.params;
    if (id === req.user?.id) {
        return res
            .status(400)
            .json({ message: "You cannot delete your own account" });
    }
    const user = await user_1.default.findByIdAndDelete(id);
    if (!user)
        return res.status(404).json({ message: "User not found" });
    await doctor_1.default.deleteOne({ user: id }); // امسح الـ profile لو دكتور
    res.status(204).send();
};
exports.deleteUser = deleteUser;
