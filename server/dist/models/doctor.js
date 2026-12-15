"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const doctorSchema = new mongoose_1.default.Schema({
    user: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true,
    },
    specialty: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "Specialty",
        required: true,
    },
    bio: { type: String, trim: true, maxlength: 1000 },
    phone: { type: String, trim: true },
    fee: { type: Number, min: 0 },
    image: { type: String, trim: true },
    availability: [
        {
            _id: false,
            day: { type: Number, required: true, min: 0, max: 6 },
            start: { type: String, required: true },
            end: { type: String, required: true },
        },
    ],
}, { timestamps: true });
const Doctor = mongoose_1.default.model("Doctor", doctorSchema);
exports.default = Doctor;
