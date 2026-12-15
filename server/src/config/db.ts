import mongoose from "mongoose";

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI!, { dbName: "unitycare" });
  console.log("Connected to MongoDB");
};

export default connectDB;
