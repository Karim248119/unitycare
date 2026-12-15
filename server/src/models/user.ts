import mongoose, { HydratedDocument, InferSchemaType } from "mongoose";
import jwt from "jsonwebtoken";

export const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 3 },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ["patient", "doctor", "admin"],
    default: "patient",
  },
});

userSchema.methods.generateAuthToken = function () {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is missing");
  }
  return jwt.sign({ id: this._id, role: this.role }, secret, {
    expiresIn: "1000h",
  });
};

type User = InferSchemaType<typeof userSchema>;

export interface UserMethods {
  generateAuthToken(): string;
}

interface UserModel extends mongoose.Model<User, {}, UserMethods> {}

const User = mongoose.model<User, UserModel>("User", userSchema);
export default User;

export type UserDoc = HydratedDocument<User, UserMethods>;
