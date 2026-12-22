"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const user_1 = __importDefault(require("./routes/user"));
const auth_1 = __importDefault(require("./routes/auth"));
const specialty_1 = __importDefault(require("./routes/specialty"));
const doctor_1 = __importDefault(require("./routes/doctor"));
const appointment_1 = __importDefault(require("./routes/appointment"));
const error_1 = __importDefault(require("./middlewares/error"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express_1.default.json());
app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/users", user_1.default);
app.use("/api/auth", auth_1.default);
app.use("/api/specialties", specialty_1.default);
app.use("/api/doctors", doctor_1.default);
app.use("/api/appointments", appointment_1.default);
// must be last, after all routes
app.use(error_1.default);
exports.default = app;
