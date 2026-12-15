"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userSchema = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
exports.userSchema = new mongoose_1.default.Schema({
    name: { type: String, required: true, trim: true, minlength: 3 },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: ["patient", "doctor", "admin"],
        default: "patient",
    },
});
exports.userSchema.methods.generateAuthToken = function () {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error("JWT_SECRET is missing");
    }
    return jsonwebtoken_1.default.sign({ id: this._id, role: this.role }, secret, {
        expiresIn: "1000h",
    });
};
const User = mongoose_1.default.model("User", exports.userSchema);
exports.default = User;
