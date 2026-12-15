import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/user";

(async () => {
  await mongoose.connect(process.env.MONGO_URI!, { dbName: "unitycare" });
  const exists = await User.findOne({ email: process.env.ADMIN_EMAIL });
  if (!exists) {
    await User.create({
      name: "karim",
      email: process.env.ADMIN_EMAIL,
      password: await bcrypt.hash(process.env.ADMIN_PASSWORD!, 10),
      role: "admin",
    });
    console.log("Admin created");
  }
  await mongoose.disconnect();
})();
