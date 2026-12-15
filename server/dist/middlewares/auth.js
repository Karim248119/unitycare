"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = auth;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const roles_1 = require("../types/roles");
function auth(req, res, next) {
    const header = req.header("Authorization");
    if (!header?.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No token" });
    }
    try {
        const payload = jsonwebtoken_1.default.verify(header.split(" ")[1], process.env.JWT_SECRET);
        if (typeof payload === "string" ||
            typeof payload.id !== "string" ||
            !roles_1.ROLES.includes(payload.role)) {
            return res.status(401).json({ message: "Invalid token" });
        }
        req.user = { id: payload.id, role: payload.role };
        next();
    }
    catch {
        res.status(401).json({ message: "Invalid or expired token" });
    }
}
