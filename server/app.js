const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/user");
const authRoutes = require("./routes/auth");
const specialityRoutes = require("./routes/specialty");
const doctorRoutes = require("./routes/doctor");
const errorMiddleware = require("./middlewares/error");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/specialties", specialityRoutes);
app.use("/api/doctors", doctorRoutes);

// must be last, after all routes
app.use(errorMiddleware);

module.exports = app;
