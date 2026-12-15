const mongoose = require("mongoose");

const specialtySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 2,
      maxlength: 60,
    },
    description: { type: String, trim: true, maxlength: 500 },
    image: { type: String, trim: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Specialty", specialtySchema);
