import mongoose, { HydratedDocument, InferSchemaType } from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    specialty: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Specialty",
      required: true,
    },
    bio: { type: String, trim: true, maxlength: 1000 },
    phone: { type: String, trim: true },
    fee: { type: Number, min: 0 },
    image: { type: String, trim: true },
    availability: [
      {
        _id: false,
        day: { type: Number, required: true, min: 0, max: 6 },
        start: { type: String, required: true },
        end: { type: String, required: true },
      },
    ],
  },
  { timestamps: true },
);

const Doctor = mongoose.model("Doctor", doctorSchema);
export default Doctor;

type Doctor = InferSchemaType<typeof doctorSchema>;
export type DoctorDoc = HydratedDocument<Doctor>;
