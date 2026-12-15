"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.specialtySchema = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
exports.specialtySchema = new mongoose_1.default.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minlength: 2,
        maxlength: 60,
    },
    description: { type: String, trim: true, maxlength: 500 },
    image: { type: String, trim: true },
}, { timestamps: true });
const Specialty = mongoose_1.default.model("Specialty", exports.specialtySchema);
exports.default = Specialty;
