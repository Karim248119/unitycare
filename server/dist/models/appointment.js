"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.APPOINTMENT_STATUS = void 0;
const mongoose_1 = require("mongoose");
exports.APPOINTMENT_STATUS = [
    "pending",
    "confirmed",
    "rejected",
    "cancelled",
    "completed",
];
const ACTIVE_STATUSES = ["pending", "confirmed"];
const appointmentSchema = new mongoose_1.Schema({
    patient: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    doctor: { type: mongoose_1.Schema.Types.ObjectId, ref: "Doctor", required: true },
    start: { type: Date, required: true },
    end: {
        type: Date,
        required: true,
        validate: {
            validator: function (v) {
                return v > this.start;
            },
            message: "end must be after start",
        },
    },
    status: { type: String, enum: exports.APPOINTMENT_STATUS, default: "pending" },
    notes: { type: String, trim: true, maxlength: 500 },
    // true فقط لـ pending/confirmed: الحجز اللي بيحجز الوقت فعلاً
    active: { type: Boolean, default: true },
}, { timestamps: true });
// الحالة النشطة بتتحسب من الـ status دايماً، فمتتناقضش
appointmentSchema.pre("validate", function () {
    this.active = ACTIVE_STATUSES.includes(this.status);
});
// يمنع حجزين نشطين لنفس الدكتور في نفس الوقت
appointmentSchema.index({ doctor: 1, start: 1 }, { unique: true, partialFilterExpression: { active: true } });
appointmentSchema.index({ patient: 1, start: -1 });
appointmentSchema.index({ doctor: 1, start: 1, status: 1 });
exports.default = (0, mongoose_1.model)("Appointment", appointmentSchema);
