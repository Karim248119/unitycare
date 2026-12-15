import mongoose, { HydratedDocument, InferSchemaType } from "mongoose";

export const specialtySchema = new mongoose.Schema(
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

const Specialty = mongoose.model("Specialty", specialtySchema);
export default Specialty;

type Specialty = InferSchemaType<typeof specialtySchema>;
export type SpecialtyDoc = HydratedDocument<Specialty>;
