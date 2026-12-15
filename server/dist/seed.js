"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const user_1 = __importDefault(require("./models/user"));
(async () => {
    await mongoose_1.default.connect(process.env.MONGO_URI, { dbName: "unitycare" });
    const exists = await user_1.default.findOne({ email: process.env.ADMIN_EMAIL });
    if (!exists) {
        await user_1.default.create({
            name: "karim",
            email: process.env.ADMIN_EMAIL,
            password: await bcryptjs_1.default.hash(process.env.ADMIN_PASSWORD, 10),
            role: "admin",
        });
        console.log("Admin created");
    }
    await mongoose_1.default.disconnect();
})();
