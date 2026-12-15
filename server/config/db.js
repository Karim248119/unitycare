const mongoose = require("mongoose");

module.exports = async () => {
  await mongoose.connect(process.env.MONGO_URI, { dbName: "unitycare" });
  console.log("Connected to MongoDB");
};
