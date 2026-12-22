import express from "express";
import cors from "cors";
import userRoutes from "./routes/user";
import authRoutes from "./routes/auth";
import specialityRoutes from "./routes/specialty";
import doctorRoutes from "./routes/doctor";
import appointmentRoutes from "./routes/appointment";
import errorMiddleware from "./middlewares/error";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/specialties", specialityRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);

// must be last, after all routes
app.use(errorMiddleware);

export default app;
